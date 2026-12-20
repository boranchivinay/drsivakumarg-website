import { NextResponse } from "next/server";
import { z } from "zod";
import { getDb, logAudit } from "@/lib/db";
import { getCurrentAdmin } from "@/lib/auth";

const createEnquirySchema = z.object({
  patient_name: z.string().trim().min(2, "Please enter your name").max(120),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(25),
  email: z.string().trim().email().or(z.literal("")).optional(),
  preferred_date: z.string().max(40).optional(),
  category: z.string().max(80).optional(),
  treatment_interest: z.string().max(120).optional(),
  message: z.string().max(1000).optional(),
  source_page: z.string().max(160).optional(),
});

const VALID_STATUSES = [
  "New",
  "Contacted",
  "Appointment Scheduled",
  "Completed",
  "Closed",
] as const;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = createEnquirySchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message || "Invalid submission";
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    const d = parsed.data;
    const db = getDb();
    const result = db
      .prepare(
        `INSERT INTO enquiries
          (patient_name, phone, email, preferred_date, category, treatment_interest, message, source_page, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'New')`
      )
      .run(
        d.patient_name,
        d.phone,
        d.email || "",
        d.preferred_date || "",
        d.category || "New Consultation",
        d.treatment_interest || "",
        d.message || "",
        d.source_page || "/"
      );

    return NextResponse.json({ ok: true, id: Number(result.lastInsertRowid) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to save enquiry." }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const format = searchParams.get("format");

  const db = getDb();
  const rows = (
    status && status !== "ALL"
      ? db.prepare("SELECT * FROM enquiries WHERE status = ? ORDER BY created_at DESC").all(status)
      : db.prepare("SELECT * FROM enquiries ORDER BY created_at DESC").all()
  ) as Record<string, unknown>[];

  if (format === "csv") {
    if (admin.role !== "ADMIN" && admin.role !== "EDITOR") {
      return NextResponse.json({ error: "Export requires Admin or Editor role." }, { status: 403 });
    }
    const headers = [
      "ID",
      "Patient Name",
      "Phone",
      "Email",
      "Preferred Date",
      "Category",
      "Treatment Interest",
      "Status",
      "Assigned To",
      "Follow-Up Date",
      "Created At",
    ];
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [
      headers.join(","),
      ...rows.map((r) =>
        [
          r.id,
          r.patient_name,
          r.phone,
          r.email,
          r.preferred_date,
          r.category,
          r.treatment_interest,
          r.status,
          r.assigned_to,
          r.follow_up_date,
          r.created_at,
        ]
          .map(esc)
          .join(",")
      ),
    ].join("\n");

    logAudit(admin.email, "EXPORT_CSV", "enquiries", "", `Exported ${rows.length} CRM enquiries`);
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="drsivakumarg-crm-enquiries.csv"',
      },
    });
  }

  const notesStmt = db.prepare(
    "SELECT id, author_name, note, created_at FROM enquiry_notes WHERE enquiry_id = ? ORDER BY created_at DESC"
  );
  const enriched = rows.map((r) => ({
    ...r,
    notes: notesStmt.all(Number(r.id)),
  }));

  return NextResponse.json({ enquiries: enriched });
}

export async function PATCH(req: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const id = Number(body.id);
    if (!id) {
      return NextResponse.json({ error: "Missing enquiry ID" }, { status: 400 });
    }

    const db = getDb();

    if (body.status && !VALID_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: "Invalid status value" }, { status: 400 });
    }

    db.prepare(
      `UPDATE enquiries
       SET status = COALESCE(?, status),
           assigned_to = COALESCE(?, assigned_to),
           follow_up_date = COALESCE(?, follow_up_date),
           updated_at = datetime('now')
       WHERE id = ?`
    ).run(
      body.status ?? null,
      body.assigned_to ?? null,
      body.follow_up_date ?? null,
      id
    );

    if (typeof body.note === "string" && body.note.trim().length > 0) {
      db.prepare(
        "INSERT INTO enquiry_notes (enquiry_id, author_name, note) VALUES (?, ?, ?)"
      ).run(id, admin.name, body.note.trim());
    }

    logAudit(
      admin.email,
      "UPDATE_ENQUIRY",
      "enquiry",
      String(id),
      `status=${body.status || "unchanged"} assigned=${body.assigned_to || "unchanged"}`
    );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to update enquiry" }, { status: 500 });
  }
}
