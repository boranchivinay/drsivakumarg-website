import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { getAllTreatments, getSettingsWithAnnouncements } from "@/lib/content";
import { PrecisionBeamCanvas } from "@/components/visuals/PrecisionBeamCanvas";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Radiation Oncology in Hyderabad | Precision Cancer Treatment",
  description:
    "Explore modern Radiation Oncology with Dr. Siva Kumar G at Omega Hospitals, Hyderabad—combining IMRT, IGRT, RapidArc/VMAT, SRS, SRT, SBRT, ICRT, and CyberKnife.",
  alternates: { canonical: "https://drsivakumarg.com/radiation-oncology" },
};

export const dynamic = "force-dynamic";

export default function RadiationOncologyPage() {
  const { settings } = getSettingsWithAnnouncements();
  const treatments = getAllTreatments(true);

  return (
    <div className="bg-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: "Radiation Oncology Overview — Dr. Siva Kumar G",
          url: "https://drsivakumarg.com/radiation-oncology",
          specialty: "RadiationOncology",
        }}
      />

      <section className="relative bg-[#FAF7FB] border-b border-[#E2E8F0] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] flex items-center gap-2">
              <Link href="/" className="hover:text-[#0F172A]">Home</Link>
              <span>/</span>
              <span className="text-[#0F172A] font-medium">Radiation Oncology</span>
            </nav>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9B528F]">
              Specialty Overview
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F172A] leading-tight">
              Precision Radiation Oncology
            </h1>
            <p className="text-base text-[#334155] leading-relaxed">
              Radiation Oncology is one of the three core pillars of modern cancer care alongside
              surgical and medical oncology. Through computerized 3D imaging, beam modulation, and
              real-time motion management, contemporary radiotherapy delivers curative doses while
              safeguarding surrounding healthy organs.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#9B528F] text-white text-sm font-medium hover:bg-[#7A3E72]"
              >
                <span>Consult Dr. Siva Kumar G</span>
              </Link>
              <Link
                href="/treatments"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#E2E8F0] text-[#0F172A] text-sm font-medium"
              >
                <span>All Technologies</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-[#E2E8F0] overflow-hidden h-[340px] sm:h-[380px]">
              <PrecisionBeamCanvas />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-3xl overflow-hidden border border-[#E2E8F0]">
            <img
              src={settings.banner_02 || "/images/banners/02-radiation-oncology.webp"}
              alt="Modern radiation oncology linear accelerator treatment room"
              className="w-full h-[260px] sm:h-[400px] object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Curative & Organ-Preserving",
                body: "Used as primary definitive treatment in many localized cancers (such as head & neck, prostate, cervical, and select lung tumours) to preserve natural anatomy and function.",
              },
              {
                title: "Adjuvant & Neoadjuvant",
                body: "Paired before or after surgery to shrink tumours or eliminate microscopic residual cells, lowering the risk of local recurrence.",
              },
              {
                title: "Symptom Relief & Palliative Care",
                body: "Short, gentle courses can rapidly relieve pain, bleeding, or compression symptoms, supporting comfort and independence.",
              },
            ].map((card, i) => (
              <div key={i} className="p-6 rounded-2xl bg-[#FAF7FB] border border-[#E2E8F0] space-y-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#0EA5E9]" />
                <h2 className="font-display text-lg font-semibold text-[#0F172A]">{card.title}</h2>
                <p className="text-sm text-[#334155] leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F172A]">
                Radiation Treatment Modalities
              </h2>
              <Link href="/treatments" className="text-sm font-medium text-[#9B528F] hover:text-[#0F172A]">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {treatments.map((t) => (
                <Link
                  key={t.slug}
                  href={`/treatments/${t.slug}`}
                  className="editorial-card rounded-2xl p-5 flex flex-col justify-between group"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
                      {t.category}
                    </span>
                    <h3 className="font-display text-base font-semibold text-[#0F172A] mt-1 group-hover:text-[#9B528F]">
                      {t.name}
                    </h3>
                    <p className="text-xs text-[#334155] mt-2 leading-relaxed">{t.summary}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#9B528F]">
                    <span>Explore details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF7FB] border border-[#E2E8F0] flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#9B528F] mt-0.5 shrink-0" />
            <p className="text-sm text-[#334155]">
              Every radiotherapy recommendation is individualized through clinical assessment and
              multidisciplinary tumour board discussion. Radiation therapy is recommended only when
              supported by medical evidence for your specific diagnosis.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
