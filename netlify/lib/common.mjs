import { getStore } from "@netlify/blobs";
import { randomBytes, randomUUID, scrypt, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";

const hashAsync = promisify(scrypt);
const SESSION_DAYS = 30;

export const store = name => getStore({ name, consistency: "strong" });

export const json = (data, status = 200, headers = {}) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store", ...headers } });
export const fail = (message, status = 400) => json({ error: message }, status);

const sha = value => createHash("sha256").update(value).digest("hex");
export const userKey = email => encodeURIComponent(email);
export const publicUser = ({ id, nome, email, tipo_licenca }) => ({ id, nome, email, tipo_licenca });

export async function createUser({ nome, email, senha, tipo_licenca }) {
  const salt = randomBytes(16).toString("hex");
  const hash = (await hashAsync(senha, salt, 64)).toString("hex");
  const user = { id: randomUUID(), nome, email, tipo_licenca, salt, hash };
  const { modified } = await store("usuarios").setJSON(userKey(email), user, { onlyIfNew: true });
  return modified ? user : null;
}

export async function checkPassword(user, senha) {
  const hash = await hashAsync(senha, user.salt, 64);
  return timingSafeEqual(hash, Buffer.from(user.hash, "hex"));
}

const cookie = (value, maxAge) =>
  `rda_session=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
const readToken = req => /(?:^|;\s*)rda_session=([a-f0-9]{64})/.exec(req.headers.get("cookie") || "")?.[1];

export async function startSession(user) {
  const token = randomBytes(32).toString("hex");
  const maxAge = SESSION_DAYS * 86400;
  await store("sessoes").setJSON(sha(token), { email: user.email, expira: Date.now() + maxAge * 1000 });
  return cookie(token, maxAge);
}

export async function endSession(req) {
  const token = readToken(req);
  if (token) await store("sessoes").delete(sha(token));
  return cookie("", 0);
}

export async function currentUser(req) {
  const token = readToken(req);
  if (!token) return null;
  const session = await store("sessoes").get(sha(token), { type: "json" });
  if (!session || session.expira < Date.now()) return null;
  return store("usuarios").get(userKey(session.email), { type: "json" });
}
