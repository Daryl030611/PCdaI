import { cookies } from "next/headers";
import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { db } from "./prisma";
import { Role } from "@prisma/client";

const COOKIE = "pcdai_session";
function secret() {
  const value = process.env.SESSION_SECRET;
  if (!value || value.length < 32) throw new Error("Configure SESSION_SECRET com pelo menos 32 caracteres.");
  return value;
}
export function createSessionToken(userId: string) {
  const payload = Buffer.from(JSON.stringify({ userId, nonce: randomBytes(12).toString("hex"), exp: Date.now() + 1000 * 60 * 60 * 24 * 7 })).toString("base64url");
  const sig = createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}
export async function setSession(userId: string) {
  const jar = await cookies();
  jar.set(COOKIE, createSessionToken(userId), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
}
export async function getUser() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = createHmac("sha256", secret()).update(payload).digest();
  let actual: Buffer;
  try { actual = Buffer.from(signature, "base64url"); } catch { return null; }
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (data.exp < Date.now()) return null;
    return await db.user.findUnique({ where: { id: data.userId }, select: { id: true, name: true, email: true, role: true, active: true } });
  } catch { return null; }
}
export async function requireUser() {
  const user = await getUser();
  if (!user || !user.active) throw new Error("UNAUTHORIZED");
  return user;
}
export async function requireAdmin() {
  const user = await requireUser();
  const allowed: Role[] = [Role.PRESIDENT, Role.VICE_PRESIDENT, Role.SECRETARY_GENERAL, Role.COUNCIL, Role.SECRETARY];
  if (!allowed.includes(user.role)) throw new Error("FORBIDDEN");
  return user;
}
export async function clearSession() {
  (await cookies()).delete(COOKIE);
}
