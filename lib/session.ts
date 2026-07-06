import { cookies } from "next/headers";
import crypto from "crypto";

const cookieName = "dsa_connect_session";
const fallbackSecret = "local-dsa-connect-secret";

function getSecret() {
  return process.env.AUTH_SECRET || fallbackSecret;
}

function sign(value: string) {
  return crypto.createHmac("sha256", getSecret()).update(value).digest("hex");
}

export async function setSession(userId: string) {
  const payload = Buffer.from(JSON.stringify({ userId })).toString("base64url");
  const token = `${payload}.${sign(payload)}`;

  (await cookies()).set(cookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30
  });
}

export async function clearSession() {
  (await cookies()).delete(cookieName);
}

export async function getSessionUserId() {
  const token = (await cookies()).get(cookieName)?.value;

  if (!token) {
    return null;
  }

  const [payload, signature] = token.split(".");

  if (!payload || !signature || sign(payload) !== signature) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      userId?: string;
    };
    return parsed.userId || null;
  } catch {
    return null;
  }
}
