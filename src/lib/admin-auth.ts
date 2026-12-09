import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";

export const ADMIN_COOKIE_NAME = "dheway_admin_session";
export const ADMIN_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export function getAdminSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.BLOB_READ_WRITE_TOKEN ||
    "dev-insecure-admin-secret"
  );
}

export function getAdminEmail() {
  return (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
}

export function signAdminPayload(value: string) {
  return createHmac("sha256", getAdminSecret()).update(value).digest("hex");
}

export function createAdminToken(email: string) {
  const payload = Buffer.from(
    JSON.stringify({
      email: email.trim().toLowerCase(),
      ts: Date.now(),
    }),
  ).toString("base64url");
  return `${payload}.${signAdminPayload(payload)}`;
}

export function readAdminToken(token: string | undefined) {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, signature] = parts;
  const expected = signAdminPayload(payload);

  try {
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  } catch {
    return null;
  }

  try {
    const data = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as { email?: string; ts?: number };
    if (!data.email || !Number.isFinite(data.ts)) return null;
    if (Date.now() - Number(data.ts) > ADMIN_MAX_AGE_SECONDS * 1000) return null;
    if (data.email !== getAdminEmail()) return null;
    return { email: data.email };
  } catch {
    return null;
  }
}

export function isAdminConfigured() {
  return Boolean(getAdminEmail() && process.env.ADMIN_PASSWORD_HASH);
}

export async function verifyAdminCredentials(email: string, password: string) {
  const expectedEmail = getAdminEmail();
  const hash = process.env.ADMIN_PASSWORD_HASH || "";
  if (!expectedEmail || !hash) return false;
  if (email.trim().toLowerCase() !== expectedEmail) return false;
  return bcrypt.compare(password, hash);
}

export async function createAdminSession(email: string) {
  const token = createAdminToken(email);
  const jar = await cookies();
  jar.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_MAX_AGE_SECONDS,
  });
}

export async function clearAdminSession() {
  const jar = await cookies();
  jar.delete(ADMIN_COOKIE_NAME);
}

export async function getAdminSession() {
  const jar = await cookies();
  return readAdminToken(jar.get(ADMIN_COOKIE_NAME)?.value);
}

export async function requireAdminSession() {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("Unauthorized");
  }
  return session;
}
