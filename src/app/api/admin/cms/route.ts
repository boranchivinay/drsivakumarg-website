import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDb, getSiteSettings, logAudit } from "@/lib/db";
import { getCurrentAdmin } from "@/lib/auth";

export async function GET(req: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const resource = searchParams.get("resource") || "overview";
  const db = getDb();

  if (resource === "overview") {
    const totalEnquiries = (db.prepare("SELECT COUNT(*) as c FROM enquiries").get() as { c: number }).c;
    const newEnquiries = (db.prepare("SELECT COUNT(*) as c FROM enquiries WHERE status = 'New'").get() as { c: number }).c;
    const scheduled = (db.prepare("SELECT COUNT(*) as c FROM enquiries WHERE status = 'Appointment Scheduled'").get() as { c: number }).c;
    const publishedBlogs = (db.prepare("SELECT COUNT(*) as c FROM blog_posts WHERE status = 'PUBLISHED'").get() as { c: number }).c;
    const treatmentsCount = (db.prepare("SELECT COUNT(*) as c FROM treatments").get() as { c: number }).c;
    const cancersCount = (db.prepare("SELECT COUNT(*) as c FROM cancers").get() as { c: number }).c;

    return NextResponse.json({
      stats: {
        totalEnquiries,
        newEnquiries,
        scheduled,
        publishedBlogs,
        treatmentsCount,
        cancersCount,
      },
      settings: getSiteSettings(),
    });
  }

  if (resource === "settings") {
    return NextResponse.json({ settings: getSiteSettings() });
  }
  if (resource === "treatments") {
    return NextResponse.json({
      items: db.prepare("SELECT id, slug, name, short_name, category, hero_image, summary, seo_title, seo_description, published FROM treatments ORDER BY sort_order ASC").all(),
    });
  }
  if (resource === "cancers") {
    return NextResponse.json({
      items: db.prepare("SELECT id, slug, name, summary, seo_title, seo_description, published FROM cancers ORDER BY sort_order ASC").all(),
    });
  }
  if (resource === "blogs") {
    return NextResponse.json({
      items: db.prepare("SELECT * FROM blog_posts ORDER BY created_at DESC").all(),
    });
  }
  if (resource === "faqs") {
    return NextResponse.json({
      items: db.prepare("SELECT * FROM faqs ORDER BY sort_order ASC, id ASC").all(),
    });
  }
  if (resource === "testimonials") {
    return NextResponse.json({
      items: db.prepare("SELECT * FROM testimonials ORDER BY id DESC").all(),
    });
  }
  if (resource === "staff") {
    if (admin.role !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({
      items: db.prepare("SELECT id, name, email, role, active, created_at FROM users ORDER BY id ASC").all(),
    });
  }
  if (resource === "media") {
    return NextResponse.json({
      items: db.prepare("SELECT * FROM media_items ORDER BY uploaded_at DESC").all(),
    });
  }
  if (resource === "audit") {
    return NextResponse.json({
      items: db.prepare("SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 100").all(),
    });
  }

  return NextResponse.json({ error: "Unknown resource" }, { status: 400 });
}

export async function POST(req: Request) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const { resource, action, data } = body;
    const db = getDb();

    if (resource === "settings" && action === "save") {
      const stmt = db.prepare(
        "INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')"
      );
      for (const [k, v] of Object.entries(data || {})) {
        stmt.run(k, String(v ?? ""));
      }
      logAudit(admin.email, "UPDATE_SETTINGS", "site_settings", "", `Updated ${Object.keys(data || {}).length} keys`);
      return NextResponse.json({ ok: true });
    }

    if (resource === "treatments" && action === "update") {
      db.prepare(
        `UPDATE treatments
         SET name = ?, summary = ?, hero_image = ?, seo_title = ?, seo_description = ?, published = ?, updated_at = datetime('now')
         WHERE id = ?`
      ).run(
        data.name,
        data.summary,
        data.hero_image,
        data.seo_title,
        data.seo_description,
        data.published ? 1 : 0,
        Number(data.id)
      );
      logAudit(admin.email, "UPDATE_TREATMENT", "treatment", String(data.id), data.name);
      return NextResponse.json({ ok: true });
    }

    if (resource === "cancers" && action === "update") {
      db.prepare(
        `UPDATE cancers
         SET name = ?, summary = ?, seo_title = ?, seo_description = ?, published = ?, updated_at = datetime('now')
         WHERE id = ?`
      ).run(
        data.name,
        data.summary,
        data.seo_title,
        data.seo_description,
        data.published ? 1 : 0,
        Number(data.id)
      );
      logAudit(admin.email, "UPDATE_CANCER", "cancer", String(data.id), data.name);
      return NextResponse.json({ ok: true });
    }

    if (resource === "blogs") {
      if (action === "create") {
        const slug = String(data.slug || data.title)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "");
        const res = db
          .prepare(
            `INSERT INTO blog_posts (slug, title, category, tags, excerpt, content, featured_image, status, published_at, seo_title, seo_description)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .run(
            slug,
            data.title,
            data.category || "Patient Education",
            JSON.stringify(
              typeof data.tags === "string"
                ? data.tags.split(",").map((t: string) => t.trim()).filter(Boolean)
                : data.tags || []
            ),
            data.excerpt || "",
            data.content || "",
            data.featured_image || "/images/banners/05-cancer-treatment.webp",
            data.status || "DRAFT",
            data.published_at || new Date().toISOString(),
            data.seo_title || data.title,
            data.seo_description || data.excerpt || ""
          );
        logAudit(admin.email, "CREATE_BLOG", "blog_post", String(res.lastInsertRowid), data.title);
        return NextResponse.json({ ok: true, id: Number(res.lastInsertRowid) });
      }
      if (action === "update") {
        db.prepare(
          `UPDATE blog_posts
           SET title = ?, category = ?, excerpt = ?, content = ?, status = ?, published_at = ?, seo_title = ?, seo_description = ?, updated_at = datetime('now')
           WHERE id = ?`
        ).run(
          data.title,
          data.category,
          data.excerpt,
          data.content,
          data.status,
          data.published_at || new Date().toISOString(),
          data.seo_title || data.title,
          data.seo_description || data.excerpt,
          Number(data.id)
        );
        logAudit(admin.email, "UPDATE_BLOG", "blog_post", String(data.id), data.title);
        return NextResponse.json({ ok: true });
      }
      if (action === "delete") {
        db.prepare("DELETE FROM blog_posts WHERE id = ?").run(Number(data.id));
        logAudit(admin.email, "DELETE_BLOG", "blog_post", String(data.id), "");
        return NextResponse.json({ ok: true });
      }
    }

    if (resource === "faqs") {
      if (action === "create") {
        db.prepare("INSERT INTO faqs (category, question, answer, published) VALUES (?, ?, ?, 1)").run(
          data.category || "General",
          data.question,
          data.answer
        );
        logAudit(admin.email, "CREATE_FAQ", "faq", "", data.question);
        return NextResponse.json({ ok: true });
      }
      if (action === "delete") {
        db.prepare("DELETE FROM faqs WHERE id = ?").run(Number(data.id));
        logAudit(admin.email, "DELETE_FAQ", "faq", String(data.id), "");
        return NextResponse.json({ ok: true });
      }
    }

    if (resource === "testimonials") {
      if (action === "create") {
        db.prepare(
          "INSERT INTO testimonials (patient_label, treatment_context, quote, consent_verified, published) VALUES (?, ?, ?, ?, ?)"
        ).run(
          data.patient_label,
          data.treatment_context || "Radiation Oncology",
          data.quote,
          data.consent_verified ? 1 : 0,
          data.consent_verified && data.published ? 1 : 0
        );
        logAudit(admin.email, "CREATE_TESTIMONIAL", "testimonial", "", data.patient_label);
        return NextResponse.json({ ok: true });
      }
      if (action === "delete") {
        db.prepare("DELETE FROM testimonials WHERE id = ?").run(Number(data.id));
        logAudit(admin.email, "DELETE_TESTIMONIAL", "testimonial", String(data.id), "");
        return NextResponse.json({ ok: true });
      }
    }

    if (resource === "staff") {
      if (admin.role !== "ADMIN") return NextResponse.json({ error: "Admin role required" }, { status: 403 });
      if (action === "create") {
        const hash = bcrypt.hashSync(String(data.password || "ClinicStaff@2026"), 10);
        db.prepare(
          "INSERT INTO users (name, email, password_hash, role, active) VALUES (?, ?, ?, ?, 1)"
        ).run(data.name, String(data.email).toLowerCase(), hash, data.role || "STAFF");
        logAudit(admin.email, "CREATE_STAFF", "user", "", data.email);
        return NextResponse.json({ ok: true });
      }
    }

    return NextResponse.json({ error: "Unsupported operation" }, { status: 400 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Operation failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
