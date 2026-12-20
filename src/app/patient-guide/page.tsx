import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, CheckCircle2, ClipboardList, HeartHandshake, ShieldCheck } from "lucide-react";
import { getPublishedFaqs, getSettingsWithAnnouncements } from "@/lib/content";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const metadata: Metadata = {
  title: "Patient Guide & Radiation Treatment Journey | Dr. Siva Kumar G",
  description:
    "Step-by-step patient guide to radiation therapy: first consultation, medical records checklist, CT simulation, daily treatment sessions, supportive care, and follow-up.",
  alternates: { canonical: "https://drsivakumarg.com/patient-guide" },
};

export const dynamic = "force-dynamic";

export default function PatientGuidePage() {
  const { settings } = getSettingsWithAnnouncements();
  const faqs = getPublishedFaqs();

  const stages = [
    {
      num: "01",
      title: "First Consultation",
      desc: "Dr. Siva Kumar G reviews your diagnosis, scans, and overall health in an unhurried consultation with you and your family. We explain whether radiation therapy is recommended, alternative options, expected duration, and realistic goals.",
    },
    {
      num: "02",
      title: "Medical Records & Reports Checklist",
      desc: "Bring biopsy/histopathology reports, immunohistochemistry or genetic panels, CT/MRI/PET-CT reports and CDs, surgical discharge summaries, prior chemotherapy notes, and your list of daily medications.",
    },
    {
      num: "03",
      title: "Simulation & Precision Imaging",
      desc: "During CT simulation (typically 30–45 minutes), you lie comfortably on a flat couch while a custom immobilization mask or body cradle is shaped so your position is reproducible every day.",
    },
    {
      num: "04",
      title: "Individualized Treatment Planning",
      desc: "Over the next few working days, your doctor contours the exact tumour target and nearby healthy organs, while medical physicists optimize beam angles and perform independent safety QA before your first session.",
    },
    {
      num: "05",
      title: "Daily Radiation Treatment Sessions",
      desc: "Sessions are painless, outpatient visits usually lasting 10–20 minutes. You can hear and speak with our therapists via intercom throughout. Weekly on-treatment reviews track your comfort closely.",
    },
    {
      num: "06",
      title: "Follow-Up Visits & Recovery",
      desc: "After finishing therapy, structured follow-up visits monitor healing, manage any lingering fatigue or skin sensitivity, and coordinate surveillance scans with your multidisciplinary team.",
    },
  ];

  return (
    <div className="bg-white">
      <section className="bg-[#FAF8F5] border-b border-[#E6E2DA] py-16 lg:py-22">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] flex items-center gap-2">
              <Link href="/" className="hover:text-[#0B1F3A]">Home</Link>
              <span>/</span>
              <span className="text-[#0B1F3A] font-medium">Patient Guide</span>
            </nav>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E7C7B]">
              Patient Education &amp; Support
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0B1F3A] leading-tight">
              Your Radiation Therapy Journey, Explained Clearly
            </h1>
            <p className="text-base text-[#3E4C5E] leading-relaxed">
              Every step of precision radiation therapy is designed around safety, dignity, and
              comfort. This guide prepares you and your caregivers for what to expect from day one
              through recovery.
            </p>
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#1A5A96]"
            >
              <Calendar className="w-4 h-4 text-[#B6914C]" />
              <span>Schedule a Consultation</span>
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-[#E6E2DA] bg-white">
              <img
                src={settings.banner_04 || "/images/banners/04-patient-care.webp"}
                alt="Dr. Siva Kumar G guiding a patient and family during consultation"
                className="w-full h-[260px] sm:h-[340px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stages.map((s) => (
              <div key={s.num} className="p-7 rounded-2xl bg-[#FAF8F5] border border-[#E6E2DA] space-y-3">
                <span className="text-xs font-semibold tracking-widest text-[#B6914C]">{s.num}</span>
                <h2 className="font-display text-xl font-semibold text-[#0B1F3A]">{s.title}</h2>
                <p className="text-sm text-[#3E4C5E] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl border border-[#E6E2DA] bg-white space-y-4">
              <div className="flex items-center gap-2.5">
                <ClipboardList className="w-5 h-5 text-[#1A5A96]" />
                <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                  General Supportive Care Tips
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-[#3E4C5E]">
                {[
                  "Prioritize gentle hydration and protein-rich, balanced home meals.",
                  "Rest when fatigued; light walking often helps maintain energy levels.",
                  "Use only mild, fragrance-free skin cleansers on the treated area and avoid heating pads or direct sun exposure.",
                  "Inform your radiation nurse or doctor promptly about any new discomfort—early support keeps treatment comfortable.",
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0E7C7B] mt-0.5 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-[#FAF8F5] border border-[#E6E2DA] space-y-4">
              <div className="flex items-center gap-2.5">
                <HeartHandshake className="w-5 h-5 text-[#0E7C7B]" />
                <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                  Understanding Side Effects
                </h2>
              </div>
              <p className="text-sm text-[#3E4C5E] leading-relaxed">
                Unlike systemic therapies that circulate throughout the whole body, external beam
                radiation affects primarily the localized region being treated. Most acute side
                effects—such as mild tiredness or temporary skin redness—build gradually during the
                course and settle in the weeks after completion.
              </p>
              <div className="p-4 rounded-xl bg-white border border-[#E6E2DA] flex items-start gap-2.5 text-xs text-[#3E4C5E]">
                <ShieldCheck className="w-4 h-4 text-[#B6914C] mt-0.5 shrink-0" />
                <span>
                  Every patient responds differently. Your care team reviews site-specific
                  expectations and supportive medications before treatment begins.
                </span>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="font-display text-3xl font-semibold text-[#0B1F3A] text-center">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>
    </div>
  );
}
