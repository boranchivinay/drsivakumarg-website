import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { getDb, logAudit } from "@/lib/db";
import { createSessionToken, getCurrentAdmin, SESSION_COOKIE } from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function GET() {
  const session = await getCurrentAdmin();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, user: session });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Please enter a valid email and password." }, { status: 400 });
    }

    const db = getDb();
    const user = db
      .prepare("SELECT id, name, email, password_hash, role, active FROM users WHERE email = ?")
      .get(parsed.data.email.trim().toLowerCase()) as
      | { id: number; name: string; email: string; password_hash: string; role: string; active: number }
      | undefined;

    if (!user || !user.active || !bcrypt.compareSync(parsed.data.password, user.password_hash)) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const session = {
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role as "ADMIN" | "EDITOR" | "STAFF",
    };

    const token = await createSessionToken(session);
    logAudit(user.email, "LOGIN", "user", String(user.id), "Admin portal login");

    const res = NextResponse.json({ ok: true, user: session });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Authentication failed." }, { status: 500 });
  }
}

export async function DELETE() {
  const session = await getCurrentAdmin();
  if (session) {
    logAudit(session.email, "LOGOUT", "user", String(session.userId), "Admin portal logout");
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE);
  return res;
}
