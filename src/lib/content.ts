import { getDb, getSiteSettings } from "./db";

export interface TreatmentItem {
  id: number;
  slug: string;
  name: string;
  short_name: string;
  category: string;
  hero_image: string;
  summary: string;
  introduction: string;
  how_it_works: string;
  clinical_applications: string[];
  treatment_planning: string;
  patient_preparation: string[];
  treatment_journey: { step: string; detail: string }[];
  possible_side_effects: string[];
  faqs: { q: string; a: string }[];
  seo_title: string;
  seo_description: string;
  published: number;
}

export interface CancerItem {
  id: number;
  slug: string;
  name: string;
  hero_image: string;
  summary: string;
  overview: string;
  role_of_radiation: string;
  common_techniques: string[];
  multidisciplinary_note: string;
  what_to_expect: string[];
  faqs: { q: string; a: string }[];
  seo_title: string;
  seo_description: string;
  published: number;
}

export interface BlogItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  tags: string[];
  excerpt: string;
  content: string;
  featured_image: string;
  status: string;
  published_at: string | null;
  seo_title: string;
  seo_description: string;
}

export interface FaqItem {
  id: number;
  category: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: number;
  patient_label: string;
  treatment_context: string;
  quote: string;
  consent_verified: number;
  published: number;
}

function safeJson<T>(val: string, fallback: T): T {
  try {
    return JSON.parse(val) as T;
  } catch {
    return fallback;
  }
}

export function getAllTreatments(publishedOnly = true): TreatmentItem[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT * FROM treatments ${publishedOnly ? "WHERE published = 1" : ""} ORDER BY sort_order ASC, id ASC`
    )
    .all() as Record<string, unknown>[];

  return rows.map((r) => ({
    id: Number(r.id),
    slug: String(r.slug),
    name: String(r.name),
    short_name: String(r.short_name),
    category: String(r.category),
    hero_image: String(r.hero_image),
    summary: String(r.summary),
    introduction: String(r.introduction),
    how_it_works: String(r.how_it_works),
    clinical_applications: safeJson(String(r.clinical_applications), []),
    treatment_planning: String(r.treatment_planning),
    patient_preparation: safeJson(String(r.patient_preparation), []),
    treatment_journey: safeJson(String(r.treatment_journey), []),
    possible_side_effects: safeJson(String(r.possible_side_effects), []),
    faqs: safeJson(String(r.faqs), []),
    seo_title: String(r.seo_title),
    seo_description: String(r.seo_description),
    published: Number(r.published),
  }));
}

export function getTreatmentBySlug(slug: string): TreatmentItem | null {
  const all = getAllTreatments(true);
  return all.find((t) => t.slug === slug) || null;
}

export function getAllCancers(publishedOnly = true): CancerItem[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT * FROM cancers ${publishedOnly ? "WHERE published = 1" : ""} ORDER BY sort_order ASC, id ASC`
    )
    .all() as Record<string, unknown>[];

  return rows.map((r) => ({
    id: Number(r.id),
    slug: String(r.slug),
    name: String(r.name),
    hero_image: String(r.hero_image),
    summary: String(r.summary),
    overview: String(r.overview),
    role_of_radiation: String(r.role_of_radiation),
    common_techniques: safeJson(String(r.common_techniques), []),
    multidisciplinary_note: String(r.multidisciplinary_note),
    what_to_expect: safeJson(String(r.what_to_expect), []),
    faqs: safeJson(String(r.faqs), []),
    seo_title: String(r.seo_title),
    seo_description: String(r.seo_description),
    published: Number(r.published),
  }));
}

export function getCancerBySlug(slug: string): CancerItem | null {
  const all = getAllCancers(true);
  return all.find((c) => c.slug === slug) || null;
}

export function getPublishedBlogs(): BlogItem[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT * FROM blog_posts
       WHERE status = 'PUBLISHED' OR (status = 'SCHEDULED' AND published_at <= datetime('now'))
       ORDER BY COALESCE(published_at, created_at) DESC`
    )
    .all() as Record<string, unknown>[];

  return rows.map((r) => ({
    id: Number(r.id),
    slug: String(r.slug),
    title: String(r.title),
    category: String(r.category),
    tags: safeJson(String(r.tags), []),
    excerpt: String(r.excerpt),
    content: String(r.content),
    featured_image: String(r.featured_image),
    status: String(r.status),
    published_at: r.published_at ? String(r.published_at) : null,
    seo_title: String(r.seo_title || r.title),
    seo_description: String(r.seo_description || r.excerpt),
  }));
}

export function getBlogBySlug(slug: string): BlogItem | null {
  const all = getPublishedBlogs();
  return all.find((b) => b.slug === slug) || null;
}

export function getPublishedFaqs(): FaqItem[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT id, category, question, answer FROM faqs WHERE published = 1 ORDER BY sort_order ASC, id ASC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: Number(r.id),
    category: String(r.category),
    question: String(r.question),
    answer: String(r.answer),
  }));
}

export function getConsentedTestimonials(): TestimonialItem[] {
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT id, patient_label, treatment_context, quote, consent_verified, published FROM testimonials WHERE consent_verified = 1 AND published = 1 ORDER BY id DESC"
    )
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: Number(r.id),
    patient_label: String(r.patient_label),
    treatment_context: String(r.treatment_context),
    quote: String(r.quote),
    consent_verified: Number(r.consent_verified),
    published: Number(r.published),
  }));
}

export function getSettingsWithAnnouncements() {
  const settings = getSiteSettings();
  const announcements = safeJson<string[]>(settings.announcement_items || "[]", []);
  return { settings, announcements };
}
