import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "drsiva_admin_session";

export interface AdminSession {
  userId: number;
  email: string;
  name: string;
  role: "ADMIN" | "EDITOR" | "STAFF";
}

function getSecretKey(): Uint8Array {
  const secret =
    process.env.AUTH_SECRET || "drsivakumarg-radiation-oncology-dev-secret-change-in-prod-2026";
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(payload: AdminSession): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());
}

export async function verifySessionToken(token: string): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return {
      userId: Number(payload.userId),
      email: String(payload.email),
      name: String(payload.name),
      role: (payload.role as AdminSession["role"]) || "STAFF",
    };
  } catch {
    return null;
  }
}

export async function getCurrentAdmin(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}
