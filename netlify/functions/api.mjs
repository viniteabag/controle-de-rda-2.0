import { randomUUID } from "node:crypto";
import { store, json, fail, publicUser, createUser, currentUser, endSession } from "../lib/common.mjs";

const MAX_SIZE = 20 * 1024 * 1024;
const PART_SIZE = 3 * 1024 * 1024;               // abaixo do limite de corpo das Functions
const MAX_PARTS = Math.ceil(MAX_SIZE / PART_SIZE);
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const partKey = (uploadId, n) => `${uploadId}/${n}`;

async function removeParts(uploadId, total) {
  const files = store("arquivos");
  await Promise.all(Array.from({ length: total }, (_, n) => files.delete(partKey(uploadId, n))));
}

async function listRdas() {
  const meta = store("rdas");
  const { blobs } = await meta.list();
  const keys = blobs.map(b => b.key).sort();
  const result = [];
  for (let i = 0; i < keys.length; i += 25) {
    const batch = await Promise.all(keys.slice(i, i + 25).map(k => meta.get(k, { type: "json" })));
    result.push(...batch.filter(Boolean));
  }
  return result.map(({ uploadId, partes, ...rda }) => rda);
}

export default async req => {
  const user = await currentUser(req);
  const path = new URL(req.url).pathname.replace(/^\/api\//, "").split("/");
  const [resource, id, sub] = path;
  const method = req.method;

  if (resource === "logout" && method === "POST") {
    return json({ ok: true }, 200, { "Set-Cookie": await endSession(req) });
  }
  if (!user) return fail("Sua sessão expirou. Faça login novamente.", 401);
  const admin = user.tipo_licenca === "administrador";

  if (resource === "me" && method === "GET") return json({ user: publicUser(user) });

  if (resource === "users") {
    if (!admin) return fail("Acesso negado.", 403);
    if (method === "GET") {
      const users = store("usuarios");
      const { blobs } = await users.list();
      const all = await Promise.all(blobs.map(b => users.get(b.key, { type: "json" })));
      return json(all.filter(Boolean).map(publicUser).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR")));
    }
    if (method === "POST") {
      const body = await req.json().catch(() => ({}));
      const nome = String(body.nome || "").trim();
      const email = String(body.email || "").trim().toLowerCase();
      const senha = String(body.senha || "");
      const tipo_licenca = body.tipo_licenca;
      if (!nome || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Informe nome e e-mail válidos.");
      if (senha.length < 6) return fail("A senha deve ter pelo menos 6 caracteres.");
      if (!["padrao", "administrador"].includes(tipo_licenca)) return fail("Tipo de licença inválido.");
      const created = await createUser({ nome, email, senha, tipo_licenca });
      return created ? json({ user: publicUser(created) }, 201) : fail("Já existe um usuário com este e-mail.", 409);
    }
  }

  // Envio em partes: PUT /api/uploads/{uploadId}/{n}
  if (resource === "uploads" && method === "PUT") {
    const n = Number(sub);
    if (!UUID.test(id || "") || !Number.isInteger(n) || n < 0 || n >= MAX_PARTS) return fail("Envio inválido.");
    const data = await req.arrayBuffer();
    if (!data.byteLength || data.byteLength > PART_SIZE) return fail("Parte do arquivo inválida.", 413);
    if (n === 0 && Buffer.from(data.slice(0, 5)).toString() !== "%PDF-") return fail("O arquivo não é um PDF válido.");
    const { modified } = await store("arquivos").set(partKey(id, n), data, {
      onlyIfNew: true, metadata: { size: data.byteLength, dono: user.id }
    });
    return modified ? json({ ok: true }) : fail("Parte já enviada.", 409);
  }

  if (resource === "rdas") {
    const meta = store("rdas");

    if (!id && method === "GET") return json(await listRdas());

    if (!id && method === "POST") {
      const { data_rda, nome_arquivo, uploadId, partes } = await req.json().catch(() => ({}));
      if (!DATE.test(data_rda || "") || !UUID.test(uploadId || "") ||
          !Number.isInteger(partes) || partes < 1 || partes > MAX_PARTS) return fail("Dados do RDA inválidos.");
      const files = store("arquivos");
      const infos = await Promise.all(Array.from({ length: partes }, (_, n) => files.getMetadata(partKey(uploadId, n))));
      if (infos.some(i => !i || i.metadata.dono !== user.id)) return fail("Envio incompleto. Tente novamente.");
      const tamanho = infos.reduce((sum, i) => sum + i.metadata.size, 0);
      if (tamanho > MAX_SIZE) {
        await removeParts(uploadId, partes);
        return fail("O arquivo não pode ter mais de 20 MB.", 413);
      }
      const { modified } = await meta.setJSON(data_rda, {
        id: randomUUID(), data_rda, caminho_arquivo: data_rda,
        nome_arquivo: String(nome_arquivo || "rda.pdf").slice(0, 200),
        enviado_por: user.id, criado_em: new Date().toISOString(), uploadId, partes
      }, { onlyIfNew: true });
      if (!modified) {
        await removeParts(uploadId, partes);
        return fail("Já existe um RDA cadastrado para este dia. O RDA não pode ser substituído.", 409);
      }
      return json({ ok: true }, 201);
    }

    if (!DATE.test(id || "")) return fail("Data inválida.");
    const rda = await meta.get(id, { type: "json" });
    if (!rda) return fail("RDA não encontrado.", 404);

    if (sub === "arquivo" && method === "GET") {
      const files = store("arquivos");
      let n = 0;
      const stream = new ReadableStream({
        async pull(controller) {
          const part = await files.get(partKey(rda.uploadId, n++), { type: "arrayBuffer" });
          if (!part) return controller.error(new Error("Arquivo incompleto."));
          controller.enqueue(new Uint8Array(part));
          if (n === rda.partes) controller.close();
        }
      });
      return new Response(stream, { headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename*=UTF-8''${encodeURIComponent(rda.nome_arquivo.toWellFormed())}`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff"
      } });
    }

    if (!sub && method === "DELETE") {
      if (!admin) return fail("Apenas administradores podem excluir RDAs.", 403);
      await meta.delete(id);
      await removeParts(rda.uploadId, rda.partes);
      return json({ ok: true });
    }
  }

  return fail("Não encontrado.", 404);
};

export const config = {
  path: ["/api/logout", "/api/me", "/api/users", "/api/rdas", "/api/rdas/*", "/api/uploads/*"]
};
