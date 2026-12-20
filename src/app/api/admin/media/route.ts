import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { getDb, logAudit } from "@/lib/db";
import { getCurrentAdmin } from "@/lib/auth";

export async function POST(req: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const altText = String(formData.get("alt_text") || "");

    if (!file) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Only image uploads are allowed." }, { status: 400 });
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "File exceeds 5 MB limit." }, { status: 400 });
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const bytes = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(path.join(uploadsDir, safeName), bytes);

    const url = `/uploads/${safeName}`;
    const db = getDb();
    db.prepare(
      "INSERT INTO media_items (filename, url, alt_text, mime_type, size_bytes) VALUES (?, ?, ?, ?, ?)"
    ).run(safeName, url, altText || safeName, file.type, file.size);

    logAudit(admin.email, "UPLOAD_MEDIA", "media", safeName, url);
    return NextResponse.json({ ok: true, url, filename: safeName }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Media upload failed." }, { status: 500 });
  }
}
