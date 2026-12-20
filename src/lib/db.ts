import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import {
  BLOGS_SEED,
  CANCERS_SEED,
  DEFAULT_SITE_SETTINGS,
  FAQS_SEED,
  TREATMENTS_SEED,
} from "./seed-data";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "drsivakumarg.db");

let dbInstance: DatabaseSync | null = null;

export function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA foreign_keys = ON;");

  initializeSchema(db);
  seedDatabaseIfEmpty(db);

  dbInstance = db;
  return db;
}

function initializeSchema(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'STAFF',
      active INTEGER NOT NULL DEFAULT 1,
      reset_token TEXT,
      reset_expires TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS cms_pages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      body_json TEXT NOT NULL DEFAULT '{}',
      hero_image TEXT NOT NULL DEFAULT '',
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      canonical_url TEXT NOT NULL DEFAULT '',
      published INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS treatments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      short_name TEXT NOT NULL,
      category TEXT NOT NULL,
      hero_image TEXT NOT NULL,
      summary TEXT NOT NULL,
      introduction TEXT NOT NULL,
      how_it_works TEXT NOT NULL,
      clinical_applications TEXT NOT NULL,
      treatment_planning TEXT NOT NULL,
      patient_preparation TEXT NOT NULL,
      treatment_journey TEXT NOT NULL,
      possible_side_effects TEXT NOT NULL,
      faqs TEXT NOT NULL,
      seo_title TEXT NOT NULL,
      seo_description TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS cancers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      hero_image TEXT NOT NULL,
      summary TEXT NOT NULL,
      overview TEXT NOT NULL,
      role_of_radiation TEXT NOT NULL,
      common_techniques TEXT NOT NULL,
      multidisciplinary_note TEXT NOT NULL,
      what_to_expect TEXT NOT NULL,
      faqs TEXT NOT NULL,
      seo_title TEXT NOT NULL,
      seo_description TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS blog_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      tags TEXT NOT NULL DEFAULT '[]',
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      featured_image TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'DRAFT',
      published_at TEXT,
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patient_label TEXT NOT NULL,
      treatment_context TEXT NOT NULL,
      quote TEXT NOT NULL,
      consent_verified INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patient_name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      preferred_date TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'Consultation',
      treatment_interest TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'New',
      assigned_to TEXT NOT NULL DEFAULT '',
      follow_up_date TEXT NOT NULL DEFAULT '',
      source_page TEXT NOT NULL DEFAULT '/',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enquiry_notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      enquiry_id INTEGER NOT NULL,
      author_name TEXT NOT NULL,
      note TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (enquiry_id) REFERENCES enquiries(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS media_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL,
      url TEXT NOT NULL,
      alt_text TEXT NOT NULL DEFAULT '',
      mime_type TEXT NOT NULL DEFAULT 'image/webp',
      size_bytes INTEGER NOT NULL DEFAULT 0,
      uploaded_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_email TEXT NOT NULL,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL DEFAULT '',
      details TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

function seedDatabaseIfEmpty(db: DatabaseSync) {
  const userCount = (db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }).c;
  if (userCount === 0) {
    const defaultPassword = process.env.ADMIN_INITIAL_PASSWORD || "Admin@SivaKumar2026!";
    const hash = bcrypt.hashSync(defaultPassword, 10);
    db.prepare(
      "INSERT INTO users (name, email, password_hash, role, active) VALUES (?, ?, ?, ?, 1)"
    ).run("Dr. Siva Kumar Admin", "admin@drsivakumarg.com", hash, "ADMIN");
  }

  const settingCount = (db.prepare("SELECT COUNT(*) as c FROM site_settings").get() as { c: number }).c;
  if (settingCount === 0) {
    const stmt = db.prepare("INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)");
    for (const [k, v] of Object.entries(DEFAULT_SITE_SETTINGS)) {
      stmt.run(k, v);
    }
  }

  const treatmentCount = (db.prepare("SELECT COUNT(*) as c FROM treatments").get() as { c: number }).c;
  if (treatmentCount === 0) {
    const stmt = db.prepare(`
      INSERT INTO treatments (
        slug, name, short_name, category, hero_image, summary, introduction, how_it_works,
        clinical_applications, treatment_planning, patient_preparation, treatment_journey,
        possible_side_effects, faqs, seo_title, seo_description, sort_order, published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    TREATMENTS_SEED.forEach((t, idx) => {
      stmt.run(
        t.slug,
        t.name,
        t.shortName,
        t.category,
        t.heroImage,
        t.summary,
        t.introduction,
        t.howItWorks,
        JSON.stringify(t.clinicalApplications),
        t.treatmentPlanning,
        JSON.stringify(t.patientPreparation),
        JSON.stringify(t.treatmentJourney),
        JSON.stringify(t.possibleSideEffects),
        JSON.stringify(t.faqs),
        t.seoTitle,
        t.seoDescription,
        idx + 1
      );
    });
  }

  const cancerCount = (db.prepare("SELECT COUNT(*) as c FROM cancers").get() as { c: number }).c;
  if (cancerCount === 0) {
    const stmt = db.prepare(`
      INSERT INTO cancers (
        slug, name, hero_image, summary, overview, role_of_radiation,
        common_techniques, multidisciplinary_note, what_to_expect, faqs,
        seo_title, seo_description, sort_order, published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    CANCERS_SEED.forEach((c, idx) => {
      stmt.run(
        c.slug,
        c.name,
        c.heroImage,
        c.summary,
        c.overview,
        c.roleOfRadiation,
        JSON.stringify(c.commonTechniques),
        c.multidisciplinaryNote,
        JSON.stringify(c.whatToExpect),
        JSON.stringify(c.faqs),
        c.seoTitle,
        c.seoDescription,
        idx + 1
      );
    });
  }

  const blogCount = (db.prepare("SELECT COUNT(*) as c FROM blog_posts").get() as { c: number }).c;
  if (blogCount === 0) {
    const stmt = db.prepare(`
      INSERT INTO blog_posts (
        slug, title, category, tags, excerpt, content, featured_image, status,
        published_at, seo_title, seo_description
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const b of BLOGS_SEED) {
      stmt.run(
        b.slug,
        b.title,
        b.category,
        JSON.stringify(b.tags),
        b.excerpt,
        b.content,
        b.featuredImage,
        b.status,
        b.publishedAt,
        b.seoTitle,
        b.seoDescription
      );
    }
  }

  const faqCount = (db.prepare("SELECT COUNT(*) as c FROM faqs").get() as { c: number }).c;
  if (faqCount === 0) {
    const stmt = db.prepare(
      "INSERT INTO faqs (category, question, answer, sort_order, published) VALUES (?, ?, ?, ?, 1)"
    );
    FAQS_SEED.forEach((f, idx) => stmt.run(f.category, f.question, f.answer, idx + 1));
  }

  const mediaCount = (db.prepare("SELECT COUNT(*) as c FROM media_items").get() as { c: number }).c;
  if (mediaCount === 0) {
    const stmt = db.prepare(
      "INSERT INTO media_items (filename, url, alt_text, mime_type, size_bytes) VALUES (?, ?, ?, ?, ?)"
    );
    const seedMedia = [
      ["01-homepage-hero.webp", "/images/banners/01-homepage-hero.webp", "Dr. Siva Kumar G — Radiation Oncologist in modern hospital atrium", "image/webp", 70246],
      ["02-radiation-oncology.webp", "/images/banners/02-radiation-oncology.webp", "Modern linear accelerator radiation therapy treatment suite", "image/webp", 98099],
      ["03-advanced-radiation-technology.webp", "/images/banners/03-advanced-radiation-technology.webp", "Precision radiation treatment planning and iso-dose targeting visualization", "image/webp", 106598],
      ["04-patient-care.webp", "/images/banners/04-patient-care.webp", "Dr. Siva Kumar G consulting compassionately with a patient and family", "image/webp", 100864],
      ["05-cancer-treatment.webp", "/images/banners/05-cancer-treatment.webp", "Precision radiation oncology and multidisciplinary cancer care illustration", "image/webp", 69734],
      ["dr-siva-kumar-portrait.webp", "/images/doctor/dr-siva-kumar-portrait.webp", "Official studio portrait of Dr. Siva Kumar G, Consultant Radiation Oncologist", "image/webp", 36250],
    ] as const;
    for (const m of seedMedia) {
      stmt.run(m[0], m[1], m[2], m[3], m[4]);
    }
  }
}

export function getSiteSettings(): Record<string, string> {
  const db = getDb();
  const rows = db.prepare("SELECT key, value FROM site_settings").all() as { key: string; value: string }[];
  const map: Record<string, string> = { ...DEFAULT_SITE_SETTINGS };
  for (const r of rows) {
    map[r.key] = r.value;
  }
  return map;
}

export function logAudit(
  userEmail: string,
  action: string,
  entityType: string,
  entityId = "",
  details = ""
) {
  try {
    const db = getDb();
    db.prepare(
      "INSERT INTO audit_logs (user_email, action, entity_type, entity_id, details) VALUES (?, ?, ?, ?, ?)"
    ).run(userEmail, action, entityType, entityId, details);
  } catch {
    // non-fatal audit logging
  }
}
