import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, CheckCircle2, Info, ShieldCheck } from "lucide-react";
import { getAllTreatments, getTreatmentBySlug } from "@/lib/content";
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
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) return { title: "Treatment Not Found" };
  return {
    title: treatment.seo_title || treatment.name,
    description: treatment.seo_description || treatment.summary,
    alternates: { canonical: `https://drsivakumarg.com/treatments/${treatment.slug}` },
  };
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) notFound();

  const related = getAllTreatments(true)
    .filter((t) => t.slug !== treatment.slug)
    .slice(0, 4);

  return (
    <div className="bg-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: treatment.name,
          description: treatment.summary,
          url: `https://drsivakumarg.com/treatments/${treatment.slug}`,
          specialty: "RadiationOncology",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://drsivakumarg.com/" },
            { "@type": "ListItem", position: 2, name: "Technologies", item: "https://drsivakumarg.com/treatments" },
            { "@type": "ListItem", position: 3, name: treatment.short_name, item: `https://drsivakumarg.com/treatments/${treatment.slug}` },
          ],
        }}
      />

      {/* Unique Hero */}
      <section className="relative bg-[#FAF8F5] border-b border-[#E6E2DA] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-[#0B1F3A]">Home</Link>
              <span>/</span>
              <Link href="/treatments" className="hover:text-[#0B1F3A]">Technologies</Link>
              <span>/</span>
              <span className="text-[#0B1F3A] font-medium">{treatment.short_name}</span>
            </nav>
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#0E7C7B]">
              {treatment.category}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B1F3A] leading-tight">
              {treatment.name}
            </h1>
            <p className="text-base text-[#3E4C5E] leading-relaxed">{treatment.summary}</p>
            <div className="pt-2">
              <a
                href="#book-treatment"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#1A5A96] transition-colors"
              >
                <Calendar className="w-4 h-4 text-[#B6914C]" />
                <span>Discuss {treatment.short_name} with Dr. Siva Kumar G</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-[#E6E2DA] bg-white shadow-sm">
              <img
                src={treatment.hero_image}
                alt={treatment.name}
                className="w-full h-[260px] sm:h-[340px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Clinical Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Introduction */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A]">
              Introduction
            </h2>
            <p className="text-base text-[#3E4C5E] leading-relaxed">{treatment.introduction}</p>
          </div>

          {/* How It Works */}
          <div className="p-7 sm:p-9 rounded-3xl bg-[#FAF8F5] border border-[#E6E2DA] space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              How {treatment.short_name} Works
            </h2>
            <p className="text-base text-[#3E4C5E] leading-relaxed">{treatment.how_it_works}</p>
          </div>

          {/* Clinical Applications & Patient Preparation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Potential Clinical Applications
              </h2>
              <ul className="space-y-3 text-sm sm:text-[15px] text-[#3E4C5E]">
                {treatment.clinical_applications.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0E7C7B] mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Patient Preparation
              </h2>
              <ul className="space-y-3 text-sm sm:text-[15px] text-[#3E4C5E]">
                {treatment.patient_preparation.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-[#1A5A96] mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Treatment Planning */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Treatment Planning &amp; Safety Verification
            </h2>
            <p className="text-base text-[#3E4C5E] leading-relaxed">
              {treatment.treatment_planning}
            </p>
          </div>

          {/* Treatment Journey */}
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Step-by-Step Treatment Journey
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {treatment.treatment_journey.map((step, i) => (
                <div key={i} className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E6E2DA] space-y-1.5">
                  <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                    {step.step}
                  </h3>
                  <p className="text-sm text-[#3E4C5E] leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Possible Side Effects */}
          <div className="p-7 rounded-3xl border border-[#E6E2DA] bg-white space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Possible Side Effects &amp; Supportive Care
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#3E4C5E]">
              {treatment.possible_side_effects.map((eff, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#B6914C] mt-1 shrink-0" />
                  <span>{eff}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#64748B] pt-2 border-t border-[#E6E2DA]">
              Medical Note: Side effects depend on treatment location, total dose, and individual
              health. Suitability and expected effects are reviewed thoroughly during consultation.
            </p>
          </div>

          {/* FAQs */}
          {treatment.faqs.length > 0 && (
            <div className="space-y-6">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Frequently Asked Questions
              </h2>
              <FaqAccordion
                items={treatment.faqs.map((f) => ({ question: f.q, answer: f.a }))}
              />
            </div>
          )}

          {/* Related Technologies */}
          <div className="space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Related Radiation Technologies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/treatments/${r.slug}`}
                  className="p-5 rounded-2xl border border-[#E6E2DA] hover:border-[#1A5A96]/40 flex items-center justify-between gap-4 group"
                >
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#0E7C7B] font-semibold">
                      {r.category}
                    </span>
                    <p className="font-display font-semibold text-[#0B1F3A] group-hover:text-[#1A5A96]">
                      {r.name}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#1A5A96] shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* Appointment CTA */}
          <div id="book-treatment" className="rounded-3xl bg-[#FAF8F5] border border-[#E6E2DA] p-6 sm:p-10 space-y-5">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-semibold text-[#0B1F3A]">
                Consult Dr. Siva Kumar G About {treatment.short_name}
              </h2>
              <p className="text-sm text-[#3E4C5E]">
                Request an appointment or second opinion at Omega Hospitals, Banjara Hills, Hyderabad.
              </p>
            </div>
            <AppointmentForm
              defaultTreatment={treatment.short_name}
              sourcePage={`/treatments/${treatment.slug}`}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
