import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, CheckCircle2, ShieldCheck } from "lucide-react";
import { getCancerBySlug } from "@/lib/content";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { JsonLd } from "@/components/seo/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cancer = getCancerBySlug(slug);
  if (!cancer) return { title: "Guide Not Found" };
  return {
    title: cancer.seo_title || cancer.name,
    description: cancer.seo_description || cancer.summary,
    alternates: { canonical: `https://drsivakumarg.com/cancers/${cancer.slug}` },
  };
}

export default async function CancerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cancer = getCancerBySlug(slug);
  if (!cancer) notFound();

  return (
    <div className="bg-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: `${cancer.name} — Radiation Oncology Guide`,
          description: cancer.summary,
          url: `https://drsivakumarg.com/cancers/${cancer.slug}`,
          specialty: "RadiationOncology",
        }}
      />

      <section className="bg-[#FAF8F5] border-b border-[#E6E2DA] py-14 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] flex items-center gap-2">
            <Link href="/" className="hover:text-[#0B1F3A]">Home</Link>
            <span>/</span>
            <Link href="/cancers" className="hover:text-[#0B1F3A]">Cancer Types</Link>
            <span>/</span>
            <span className="text-[#0B1F3A] font-medium">{cancer.name}</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E7C7B]">
            Patient Education Guide
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0B1F3A]">
            {cancer.name}
          </h1>
          <p className="text-base sm:text-lg text-[#3E4C5E] leading-relaxed">{cancer.summary}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {cancer.common_techniques.map((t) => (
              <span
                key={t}
                className="text-xs font-medium px-3 py-1 rounded-full bg-white border border-[#E6E2DA] text-[#0B1F3A]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">Overview</h2>
            <p className="text-base text-[#3E4C5E] leading-relaxed">{cancer.overview}</p>
          </div>

          <div className="p-7 rounded-3xl bg-[#FAF8F5] border border-[#E6E2DA] space-y-3">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Role of Radiation Therapy
            </h2>
            <p className="text-base text-[#3E4C5E] leading-relaxed">{cancer.role_of_radiation}</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              What Patients Can Expect
            </h2>
            <ul className="space-y-3 text-sm sm:text-[15px] text-[#3E4C5E]">
              {cancer.what_to_expect.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0E7C7B] mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl border border-[#E6E2DA] flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#1A5A96] mt-0.5 shrink-0" />
            <div className="text-sm text-[#3E4C5E] space-y-1">
              <p className="font-semibold text-[#0B1F3A]">Multidisciplinary Decision-Making</p>
              <p>{cancer.multidisciplinary_note}</p>
            </div>
          </div>

          {cancer.faqs.length > 0 && (
            <div className="space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={cancer.faqs.map((f) => ({ question: f.q, answer: f.a }))} />
            </div>
          )}

          <div className="rounded-3xl bg-[#FAF8F5] border border-[#E6E2DA] p-6 sm:p-10 space-y-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1A5A96]">
              <Calendar className="w-4 h-4" />
              <span>Personalized Clinical Opinion</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Book a Consultation for {cancer.name}
            </h2>
            <AppointmentForm
              defaultTreatment={cancer.name}
              sourcePage={`/cancers/${cancer.slug}`}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
