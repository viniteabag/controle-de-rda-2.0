import { store, json, fail, userKey, publicUser, createUser, checkPassword, startSession } from "../lib/common.mjs";

export default async req => {
  if (req.method !== "POST") return fail("Método não permitido.", 405);
  const body = await req.json().catch(() => ({}));
  const email = String(body.email || "").trim().toLowerCase();
  const senha = String(body.senha || "");
  if (!email || !senha) return fail("E-mail ou senha incorretos.", 401);

  let user = await store("usuarios").get(userKey(email), { type: "json" });

  // Primeiro acesso: cria o administrador inicial a partir das variáveis de ambiente
  const adminEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  if (!user && email === adminEmail && senha === process.env.ADMIN_PASSWORD) {
    user = await createUser({
      nome: process.env.ADMIN_NAME || "Administrador",
      email, senha, tipo_licenca: "administrador"
    });
  }

  if (!user || !(await checkPassword(user, senha))) return fail("E-mail ou senha incorretos.", 401);
  return json({ user: publicUser(user) }, 200, { "Set-Cookie": await startSession(user) });
};

export const config = {
  path: "/api/login",
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] }
};
