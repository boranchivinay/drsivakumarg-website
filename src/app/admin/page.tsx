"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  CalendarCheck,
  Download,
  FileText,
  Globe,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Plus,
  Save,
  Settings,
  Shield,
  Trash2,
  Users,
} from "lucide-react";
import { DoctorLogo } from "@/components/brand/DoctorLogo";

type TabKey =
  | "dashboard"
  | "crm"
  | "cms"
  | "blog"
  | "media"
  | "seo"
  | "staff"
  | "analytics"
  | "settings"
  | "audit";

interface AdminUser {
  userId: number;
  email: string;
  name: string;
  role: "ADMIN" | "EDITOR" | "STAFF";
}

interface EnquiryRecord {
  id: number;
  patient_name: string;
  phone: string;
  email: string;
  preferred_date: string;
  category: string;
  treatment_interest: string;
  message: string;
  status: string;
  assigned_to: string;
  follow_up_date: string;
  created_at: string;
  notes?: { id: number; author_name: string; note: string; created_at: string }[];
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [tab, setTab] = useState<TabKey>("dashboard");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");

  // Data states
  const [stats, setStats] = useState<Record<string, number>>({});
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [treatments, setTreatments] = useState<Record<string, unknown>[]>([]);
  const [cancers, setCancers] = useState<Record<string, unknown>[]>([]);
  const [blogs, setBlogs] = useState<Record<string, unknown>[]>([]);
  const [faqs, setFaqs] = useState<Record<string, unknown>[]>([]);
  const [testimonials, setTestimonials] = useState<Record<string, unknown>[]>([]);
  const [media, setMedia] = useState<Record<string, unknown>[]>([]);
  const [staff, setStaff] = useState<Record<string, unknown>[]>([]);
  const [auditLogs, setAuditLogs] = useState<Record<string, unknown>[]>([]);

  // New Blog Form
  const [newBlog, setNewBlog] = useState({
    title: "",
    category: "Patient Education",
    tags: "Radiation Oncology, Hyderabad",
    excerpt: "",
    content: "",
    status: "PUBLISHED",
  });

  // New FAQ Form
  const [newFaq, setNewFaq] = useState({ category: "General", question: "", answer: "" });

  // New Testimonial Form
  const [newTestimonial, setNewTestimonial] = useState({
    patient_label: "",
    treatment_context: "",
    quote: "",
    consent_verified: true,
    published: true,
  });

  // New Staff Form
  const [newStaff, setNewStaff] = useState({ name: "", email: "", role: "STAFF", password: "" });

  // CRM note drafts
  const [noteDrafts, setNoteDrafts] = useState<Record<number, string>>({});

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const loadTabData = useCallback(
    async (activeTab: TabKey, filter = statusFilter) => {
      if (activeTab === "dashboard" || activeTab === "analytics") {
        const [ov, enq] = await Promise.all([
          fetch("/api/admin/cms?resource=overview").then((r) => r.json()),
          fetch("/api/enquiries").then((r) => r.json()),
        ]);
        setStats(ov.stats || {});
        setSettings(ov.settings || {});
        setEnquiries(enq.enquiries || []);
      } else if (activeTab === "crm") {
        const res = await fetch(`/api/enquiries?status=${encodeURIComponent(filter)}`).then((r) => r.json());
        setEnquiries(res.enquiries || []);
      } else if (activeTab === "cms" || activeTab === "seo") {
        const [tr, ca, fq, te] = await Promise.all([
          fetch("/api/admin/cms?resource=treatments").then((r) => r.json()),
          fetch("/api/admin/cms?resource=cancers").then((r) => r.json()),
          fetch("/api/admin/cms?resource=faqs").then((r) => r.json()),
          fetch("/api/admin/cms?resource=testimonials").then((r) => r.json()),
        ]);
        setTreatments(tr.items || []);
        setCancers(ca.items || []);
        setFaqs(fq.items || []);
        setTestimonials(te.items || []);
      } else if (activeTab === "blog") {
        const res = await fetch("/api/admin/cms?resource=blogs").then((r) => r.json());
        setBlogs(res.items || []);
      } else if (activeTab === "media") {
        const res = await fetch("/api/admin/cms?resource=media").then((r) => r.json());
        setMedia(res.items || []);
      } else if (activeTab === "staff") {
        const res = await fetch("/api/admin/cms?resource=staff").then((r) => r.json());
        setStaff(res.items || []);
      } else if (activeTab === "settings") {
        const res = await fetch("/api/admin/cms?resource=settings").then((r) => r.json());
        setSettings(res.settings || {});
      } else if (activeTab === "audit") {
        const res = await fetch("/api/admin/cms?resource=audit").then((r) => r.json());
        setAuditLogs(res.items || []);
      }
    },
    [statusFilter]
  );

  useEffect(() => {
    fetch("/api/auth/login")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.authenticated) {
          router.replace("/admin/login");
        } else {
          setUser(data.user);
          setLoading(false);
          loadTabData("dashboard");
        }
      })
      .catch(() => router.replace("/admin/login"));
  }, [router, loadTabData]);

  useEffect(() => {
    if (!loading && user) {
      loadTabData(tab, statusFilter);
    }
  }, [tab, statusFilter, loading, user, loadTabData]);

  async function handleLogout() {
    await fetch("/api/auth/login", { method: "DELETE" });
    router.push("/admin/login");
  }

  async function updateEnquiry(id: number, patch: Record<string, string>) {
    const res = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    if (res.ok) {
      showToast("Enquiry updated");
      setNoteDrafts((prev) => ({ ...prev, [id]: "" }));
      loadTabData("crm", statusFilter);
    }
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resource: "settings", action: "save", data: settings }),
    });
    if (res.ok) showToast("Website settings saved");
  }

  async function createBlog(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/cms", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resource: "blogs", action: "create", data: newBlog }),
    });
    if (res.ok) {
      showToast("Blog article published");
      setNewBlog({ title: "", category: "Patient Education", tags: "", excerpt: "", content: "", status: "PUBLISHED" });
      loadTabData("blog");
    }
  }

  async function handleMediaUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    form.append("alt_text", file.name.replace(/\.[^.]+$/, ""));
    const res = await fetch("/api/admin/media", { method: "POST", body: form });
    if (res.ok) {
      showToast("Image uploaded to Media Library");
      loadTabData("media");
    }
  }

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#FAF7FB] flex items-center justify-center text-sm text-[#334155]">
        Loading Clinic Admin Portal...
      </div>
    );
  }

  const navItems: { key: TabKey; label: string; icon: React.ElementType; adminOnly?: boolean }[] = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "crm", label: "Appointments & CRM", icon: CalendarCheck },
    { key: "cms", label: "CMS & Clinical Pages", icon: FileText },
    { key: "blog", label: "Blog Manager", icon: BookOpen },
    { key: "media", label: "Media Library", icon: ImageIcon },
    { key: "seo", label: "SEO Manager", icon: Globe },
    { key: "staff", label: "Staff Accounts", icon: Users, adminOnly: true },
    { key: "analytics", label: "Analytics", icon: BarChart3 },
    { key: "settings", label: "Website Settings", icon: Settings },
    { key: "audit", label: "Audit Logs", icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7FB] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#0F172A] text-white flex flex-col justify-between shrink-0">
        <div className="p-5 space-y-6">
          <div className="pb-4 border-b border-white/10">
            <DoctorLogo variant="mobile" theme="dark" />
            <p className="text-[11px] text-slate-400 mt-2">
              {user.name} · <span className="text-[#8B5CF6] font-medium">{user.role}</span>
            </p>
          </div>

          <nav className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-1 gap-1">
            {navItems
              .filter((i) => !i.adminOnly || user.role === "ADMIN")
              .map((item) => {
                const Icon = item.icon;
                const active = tab === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setTab(item.key)}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-medium text-left transition-colors ${
                      active
                        ? "bg-[#9B528F] text-white"
                        : "text-slate-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
          </nav>
        </div>

        <div className="p-5 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
          <Link href="/" className="text-slate-300 hover:text-white">
            View Live Site →
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl w-full space-y-6">
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 px-5 py-3 rounded-full bg-[#0F172A] text-white text-xs font-medium shadow-lg">
            {toast}
          </div>
        )}

        {/* DASHBOARD */}
        {tab === "dashboard" && (
          <div className="space-y-8">
            <div>
              <h1 className="font-display text-3xl font-semibold text-[#0F172A]">
                Clinic Operations Dashboard
              </h1>
              <p className="text-sm text-[#334155] mt-1">
                Overview of patient enquiries, clinical content, and published articles.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                ["Total Enquiries", stats.totalEnquiries ?? 0, "CRM Leads"],
                ["New Enquiries", stats.newEnquiries ?? 0, "Needs Follow-up"],
                ["Scheduled Visits", stats.scheduled ?? 0, "Appointments"],
                ["Published Articles", stats.publishedBlogs ?? 0, "Patient Blog"],
              ].map(([label, value, sub]) => (
                <div key={String(label)} className="p-5 rounded-2xl bg-white border border-[#E2E8F0]">
                  <p className="text-xs text-[#64748B]">{label}</p>
                  <p className="font-display text-3xl font-semibold text-[#0F172A] mt-1">{value}</p>
                  <p className="text-[11px] text-[#0EA5E9] mt-1">{sub}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                  Recent Appointment Requests
                </h2>
                <button
                  type="button"
                  onClick={() => setTab("crm")}
                  className="text-xs font-medium text-[#9B528F] hover:underline"
                >
                  Open Full CRM →
                </button>
              </div>
              {enquiries.length === 0 ? (
                <p className="text-sm text-[#64748B]">
                  No appointment requests yet. Submissions from the website appear here instantly.
                </p>
              ) : (
                <div className="divide-y divide-[#E2E8F0]">
                  {enquiries.slice(0, 5).map((e) => (
                    <div key={e.id} className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm">
                      <div>
                        <p className="font-medium text-[#0F172A]">{e.patient_name}</p>
                        <p className="text-xs text-[#64748B]">
                          {e.phone} · {e.category} {e.preferred_date ? `· Preferred: ${e.preferred_date}` : ""}
                        </p>
                      </div>
                      <span className="text-xs px-3 py-1 rounded-full bg-[#FAF7FB] border border-[#E2E8F0] font-medium text-[#0F172A]">
                        {e.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* CRM & APPOINTMENTS */}
        {tab === "crm" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-2xl font-semibold text-[#0F172A]">
                  Appointments &amp; Enquiry CRM
                </h1>
                <p className="text-xs text-[#64748B]">
                  Track patient enquiries from initial request through scheduled consultation.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs text-[#0F172A]"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Appointment Scheduled">Appointment Scheduled</option>
                  <option value="Completed">Completed</option>
                  <option value="Closed">Closed</option>
                </select>
                <a
                  href="/api/enquiries?format=csv"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#9B528F] text-white text-xs font-medium hover:bg-[#7A3E72]"
                >
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </a>
              </div>
            </div>

            {enquiries.length === 0 ? (
              <div className="p-8 rounded-2xl bg-white border border-[#E2E8F0] text-sm text-[#64748B] text-center">
                No enquiries match the selected filter.
              </div>
            ) : (
              <div className="space-y-4">
                {enquiries.map((e) => (
                  <div key={e.id} className="p-5 rounded-2xl bg-white border border-[#E2E8F0] space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#0F172A]">
                          #{e.id} · {e.patient_name}
                        </h3>
                        <p className="text-xs text-[#334155] mt-0.5">
                          Phone: <strong>{e.phone}</strong> {e.email ? `· ${e.email}` : ""} ·{" "}
                          {e.category} {e.treatment_interest ? `(${e.treatment_interest})` : ""}
                        </p>
                        {e.preferred_date && (
                          <p className="text-xs text-[#0EA5E9] mt-0.5">
                            Preferred Date: {e.preferred_date}
                          </p>
                        )}
                        {e.message && (
                          <p className="text-xs text-[#64748B] mt-2 bg-[#FAF7FB] p-2.5 rounded-lg">
                            {e.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          defaultValue={e.status}
                          onChange={(ev) => updateEnquiry(e.id, { status: ev.target.value })}
                          className="rounded-xl border border-[#E2E8F0] px-3 py-1.5 text-xs font-medium text-[#0F172A]"
                        >
                          {["New", "Contacted", "Appointment Scheduled", "Completed", "Closed"].map(
                            (st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            )
                          )}
                        </select>
                        <input
                          type="date"
                          defaultValue={e.follow_up_date}
                          title="Follow-up Reminder Date"
                          onBlur={(ev) => updateEnquiry(e.id, { follow_up_date: ev.target.value })}
                          className="rounded-xl border border-[#E2E8F0] px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="pt-3 border-t border-[#E2E8F0] space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={noteDrafts[e.id] || ""}
                          onChange={(ev) =>
                            setNoteDrafts((prev) => ({ ...prev, [e.id]: ev.target.value }))
                          }
                          placeholder="Add staff follow-up note..."
                          className="flex-1 rounded-xl border border-[#E2E8F0] px-3 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => updateEnquiry(e.id, { note: noteDrafts[e.id] || "" })}
                          className="px-3.5 py-1.5 rounded-xl bg-[#0F172A] text-white text-xs font-medium"
                        >
                          Add Note
                        </button>
                      </div>
                      {e.notes && e.notes.length > 0 && (
                        <ul className="space-y-1 text-xs text-[#334155]">
                          {e.notes.map((n) => (
                            <li key={n.id} className="bg-[#FAF7FB] px-3 py-1.5 rounded-lg">
                              <strong>{n.author_name}:</strong> {n.note}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CMS (FAQs, Testimonials, Treatments overview) */}
        {tab === "cms" && (
          <div className="space-y-8">
            <h1 className="font-display text-2xl font-semibold text-[#0F172A]">
              CMS — Clinical Content, FAQs &amp; Consented Testimonials
            </h1>

            {/* Add FAQ */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#0F172A]">Manage FAQs ({faqs.length})</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  placeholder="Category (e.g., General)"
                  value={newFaq.category}
                  onChange={(e) => setNewFaq({ ...newFaq, category: e.target.value })}
                  className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs"
                />
                <input
                  placeholder="Question"
                  value={newFaq.question}
                  onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                  className="sm:col-span-2 rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs"
                />
                <textarea
                  placeholder="Doctor-verified answer"
                  value={newFaq.answer}
                  onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                  className="sm:col-span-3 rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs"
                  rows={2}
                />
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!newFaq.question) return;
                  await fetch("/api/admin/cms", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ resource: "faqs", action: "create", data: newFaq }),
                  });
                  setNewFaq({ category: "General", question: "", answer: "" });
                  showToast("FAQ added");
                  loadTabData("cms");
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0F172A] text-white text-xs font-medium"
              >
                <Plus className="w-3.5 h-3.5" /> Add FAQ
              </button>

              <div className="divide-y divide-[#E2E8F0] pt-2">
                {faqs.map((f) => (
                  <div key={Number(f.id)} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                    <div>
                      <p className="font-semibold text-[#0F172A]">{String(f.question)}</p>
                      <p className="text-[#64748B] line-clamp-1">{String(f.answer)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await fetch("/api/admin/cms", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ resource: "faqs", action: "delete", data: { id: f.id } }),
                        });
                        showToast("FAQ removed");
                        loadTabData("cms");
                      }}
                      className="text-red-600 hover:text-red-800 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Consented Testimonials */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                Consented Patient Testimonials ({testimonials.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  placeholder="Patient Name / Initials"
                  value={newTestimonial.patient_label}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, patient_label: e.target.value })}
                  className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs"
                />
                <input
                  placeholder="Treatment Context (e.g., IMRT Breast Care)"
                  value={newTestimonial.treatment_context}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, treatment_context: e.target.value })}
                  className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs"
                />
                <textarea
                  placeholder="Patient quote (written consent must be on file)"
                  value={newTestimonial.quote}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })}
                  className="sm:col-span-2 rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs"
                  rows={2}
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-[#334155]">
                <input
                  type="checkbox"
                  checked={newTestimonial.consent_verified}
                  onChange={(e) =>
                    setNewTestimonial({ ...newTestimonial, consent_verified: e.target.checked })
                  }
                />
                <span>Written patient consent verified and stored by clinic</span>
              </label>
              <button
                type="button"
                onClick={async () => {
                  if (!newTestimonial.patient_label || !newTestimonial.quote) return;
                  await fetch("/api/admin/cms", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      resource: "testimonials",
                      action: "create",
                      data: newTestimonial,
                    }),
                  });
                  setNewTestimonial({
                    patient_label: "",
                    treatment_context: "",
                    quote: "",
                    consent_verified: true,
                    published: true,
                  });
                  showToast("Consented testimonial saved");
                  loadTabData("cms");
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0F172A] text-white text-xs font-medium"
              >
                <Plus className="w-3.5 h-3.5" /> Add Testimonial
              </button>
            </div>
          </div>
        )}

        {/* BLOG MANAGER */}
        {tab === "blog" && (
          <div className="space-y-6">
            <h1 className="font-display text-2xl font-semibold text-[#0F172A]">Blog Manager</h1>
            <form onSubmit={createBlog} className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-4">
              <h2 className="font-display text-base font-semibold text-[#0F172A]">Publish New Article</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Article Title"
                  value={newBlog.title}
                  onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
                  className="rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-xs"
                />
                <input
                  placeholder="Category"
                  value={newBlog.category}
                  onChange={(e) => setNewBlog({ ...newBlog, category: e.target.value })}
                  className="rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-xs"
                />
                <input
                  placeholder="Comma-separated Tags"
                  value={newBlog.tags}
                  onChange={(e) => setNewBlog({ ...newBlog, tags: e.target.value })}
                  className="rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-xs"
                />
                <select
                  value={newBlog.status}
                  onChange={(e) => setNewBlog({ ...newBlog, status: e.target.value })}
                  className="rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-xs"
                >
                  <option value="PUBLISHED">Publish Immediately</option>
                  <option value="DRAFT">Save as Draft</option>
                  <option value="SCHEDULED">Scheduled</option>
                </select>
                <input
                  required
                  placeholder="Short Excerpt"
                  value={newBlog.excerpt}
                  onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })}
                  className="sm:col-span-2 rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-xs"
                />
                <textarea
                  required
                  rows={5}
                  placeholder="Article body (supports ## headings and - bullet lists)"
                  value={newBlog.content}
                  onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
                  className="sm:col-span-2 rounded-xl border border-[#E2E8F0] px-3.5 py-2 text-xs"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0F172A] text-white text-xs font-medium"
              >
                <Plus className="w-3.5 h-3.5" /> Save Article
              </button>
            </form>

            <div className="rounded-2xl bg-white border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
              {blogs.map((b) => (
                <div key={Number(b.id)} className="p-4 flex items-center justify-between gap-4 text-xs">
                  <div>
                    <p className="font-semibold text-[#0F172A]">{String(b.title)}</p>
                    <p className="text-[#64748B]">
                      {String(b.category)} · Status: <strong>{String(b.status)}</strong> · /blog/{String(b.slug)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await fetch("/api/admin/cms", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ resource: "blogs", action: "delete", data: { id: b.id } }),
                      });
                      showToast("Article deleted");
                      loadTabData("blog");
                    }}
                    className="text-red-600 hover:text-red-800 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MEDIA LIBRARY */}
        {tab === "media" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-2xl font-semibold text-[#0F172A]">Media Library</h1>
              <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F172A] text-white text-xs font-medium">
                <Plus className="w-3.5 h-3.5" /> Upload Image
                <input type="file" accept="image/*" onChange={handleMediaUpload} className="hidden" />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {media.map((m) => (
                <div key={Number(m.id)} className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden">
                  <img src={String(m.url)} alt={String(m.alt_text)} className="w-full h-36 object-cover" />
                  <div className="p-3 text-xs space-y-1">
                    <p className="font-semibold text-[#0F172A] truncate">{String(m.filename)}</p>
                    <p className="text-[#64748B] truncate">{String(m.url)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SEO MANAGER */}
        {tab === "seo" && (
          <div className="space-y-6">
            <h1 className="font-display text-2xl font-semibold text-[#0F172A]">SEO Metadata Manager</h1>
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
              <h2 className="font-display text-base font-semibold text-[#0F172A]">
                Treatment Pages SEO ({treatments.length})
              </h2>
              <div className="space-y-3">
                {treatments.map((t) => (
                  <div key={Number(t.id)} className="p-3.5 rounded-xl bg-[#FAF7FB] border border-[#E2E8F0] grid grid-cols-1 md:grid-cols-3 gap-2 text-xs items-center">
                    <span className="font-semibold text-[#0F172A]">/treatments/{String(t.slug)}</span>
                    <input
                      defaultValue={String(t.seo_title)}
                      onBlur={async (e) => {
                        await fetch("/api/admin/cms", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            resource: "treatments",
                            action: "update",
                            data: { ...t, seo_title: e.target.value },
                          }),
                        });
                        showToast("SEO title saved");
                      }}
                      className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5"
                    />
                    <input
                      defaultValue={String(t.seo_description)}
                      onBlur={async (e) => {
                        await fetch("/api/admin/cms", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            resource: "treatments",
                            action: "update",
                            data: { ...t, seo_description: e.target.value },
                          }),
                        });
                        showToast("Meta description saved");
                      }}
                      className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5"
                    />
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#64748B]">
                Cancer Guides indexed: {cancers.length} · Dynamic XML Sitemap: /sitemap.xml · Robots: /robots.txt
              </p>
            </div>
          </div>
        )}

        {/* STAFF ACCOUNTS */}
        {tab === "staff" && user.role === "ADMIN" && (
          <div className="space-y-6">
            <h1 className="font-display text-2xl font-semibold text-[#0F172A]">Staff Accounts &amp; Roles</h1>
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  placeholder="Full Name"
                  value={newStaff.name}
                  onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                  className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs"
                />
                <input
                  placeholder="Email"
                  value={newStaff.email}
                  onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
                  className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs"
                />
                <input
                  type="password"
                  placeholder="Initial Password"
                  value={newStaff.password}
                  onChange={(e) => setNewStaff({ ...newStaff, password: e.target.value })}
                  className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs"
                />
                <select
                  value={newStaff.role}
                  onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })}
                  className="rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs"
                >
                  <option value="STAFF">STAFF (CRM Only)</option>
                  <option value="EDITOR">EDITOR (CMS + CRM)</option>
                  <option value="ADMIN">ADMIN (Full Access)</option>
                </select>
              </div>
              <button
                type="button"
                onClick={async () => {
                  if (!newStaff.email || !newStaff.name) return;
                  await fetch("/api/admin/cms", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ resource: "staff", action: "create", data: newStaff }),
                  });
                  setNewStaff({ name: "", email: "", role: "STAFF", password: "" });
                  showToast("Staff account created");
                  loadTabData("staff");
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0F172A] text-white text-xs font-medium"
              >
                <Plus className="w-3.5 h-3.5" /> Add Staff Account
              </button>

              <div className="divide-y divide-[#E2E8F0]">
                {staff.map((s) => (
                  <div key={Number(s.id)} className="py-2.5 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-[#0F172A]">{String(s.name)}</p>
                      <p className="text-[#64748B]">{String(s.email)}</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#FAF7FB] border border-[#E2E8F0] font-medium">
                      {String(s.role)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ANALYTICS */}
        {tab === "analytics" && (
          <div className="space-y-6">
            <h1 className="font-display text-2xl font-semibold text-[#0F172A]">
              Analytics &amp; Google Integrations
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0]">
                <p className="text-xs text-[#64748B]">Google Analytics 4 (GA4)</p>
                <p className="font-semibold text-[#0F172A] mt-1">
                  {settings.ga4_id || "Not configured (set in Settings)"}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0]">
                <p className="text-xs text-[#64748B]">Google Tag Manager (GTM)</p>
                <p className="font-semibold text-[#0F172A] mt-1">
                  {settings.gtm_id || "Not configured (set in Settings)"}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0]">
                <p className="text-xs text-[#64748B]">Appointment Conversion Leads</p>
                <p className="font-display text-2xl font-semibold text-[#0EA5E9] mt-1">
                  {stats.totalEnquiries ?? 0}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* WEBSITE SETTINGS */}
        {tab === "settings" && (
          <form onSubmit={saveSettings} className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-2xl font-semibold text-[#0F172A]">
                Website &amp; Doctor Profile Settings
              </h1>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0F172A] text-white text-xs font-medium"
              >
                <Save className="w-3.5 h-3.5" /> Save Settings
              </button>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {[
                ["doctor_name", "Doctor Name"],
                ["qualifications", "Qualifications"],
                ["designation", "Designation"],
                ["hospital_name", "Hospital Name"],
                ["hospital_address", "Hospital Address"],
                ["experience_summary", "Experience Summary"],
                ["registration_number", "Medical Registration / AROI"],
                ["phone_primary", "Direct Phone"],
                ["phone_hospital", "Hospital Phone"],
                ["whatsapp_number", "WhatsApp Number (digits only)"],
                ["email_primary", "Primary Email"],
                ["opd_hours", "Consultation Hours"],
                ["hero_heading", "Homepage Hero Heading"],
                ["hero_subheading", "Homepage Hero Supporting Text"],
                ["social_instagram", "Instagram URL"],
                ["social_facebook", "Facebook URL"],
                ["social_youtube", "YouTube URL"],
                ["social_linkedin", "LinkedIn URL"],
                ["ga4_id", "Google Analytics 4 ID (G-XXXX)"],
                ["gtm_id", "Google Tag Manager ID (GTM-XXXX)"],
              ].map(([key, label]) => (
                <div key={key}>
                  <label className="block font-medium text-[#0F172A] mb-1">{label}</label>
                  <input
                    value={settings[key] || ""}
                    onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#0F172A]"
                  />
                </div>
              ))}
            </div>
          </form>
        )}

        {/* AUDIT LOGS */}
        {tab === "audit" && (
          <div className="space-y-4">
            <h1 className="font-display text-2xl font-semibold text-[#0F172A]">Security &amp; Audit Logs</h1>
            <div className="rounded-2xl bg-white border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
              {auditLogs.map((log) => (
                <div key={Number(log.id)} className="p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-semibold text-[#0F172A]">{String(log.action)}</span>{" "}
                    <span className="text-[#64748B]">by {String(log.user_email)}</span>
                    {Boolean(log.details) && (
                      <span className="text-[#334155]"> — {String(log.details)}</span>
                    )}
                  </div>
                  <span className="text-[#64748B]">{String(log.created_at)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
