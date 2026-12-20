import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { getAllCancers } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cancer Types Treated | Patient Education Guides",
  description:
    "Balanced, medically accurate guides on the role of precision radiation therapy across breast, head & neck, lung, prostate, cervical, brain, GI, liver, pancreatic cancers, and lymphoma.",
  alternates: { canonical: "https://drsivakumarg.com/cancers" },
};

export const dynamic = "force-dynamic";

export default function CancersHubPage() {
  const cancers = getAllCancers(true);

  return (
    <div className="bg-white">
      <section className="bg-[#FAF7FB] border-b border-[#E2E8F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] flex items-center gap-2">
            <Link href="/" className="hover:text-[#0F172A]">Home</Link>
            <span>/</span>
            <span className="text-[#0F172A] font-medium">Cancer Types</span>
          </nav>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F172A]">
            Cancer Types &amp; Patient Education
          </h1>
          <p className="text-base text-[#334155] max-w-3xl leading-relaxed">
            Balanced, evidence-based explanations of how radiation oncology fits into
            multidisciplinary care. Radiation therapy is not indicated for every patient or every
            stage—individual treatment plans are developed through tumour board review.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cancers.map((c) => (
              <Link
                key={c.slug}
                href={`/cancers/${c.slug}`}
                className="editorial-card rounded-2xl p-6 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <h2 className="font-display text-xl font-semibold text-[#0F172A] group-hover:text-[#9B528F]">
                    {c.name}
                  </h2>
                  <p className="text-sm text-[#334155] leading-relaxed">{c.summary}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {c.common_techniques.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#FAF7FB] border border-[#E2E8F0] text-[#334155]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="mt-6 pt-4 border-t border-[#E2E8F0]/70 inline-flex items-center gap-1.5 text-xs font-medium text-[#9B528F]">
                  <span>Read Patient Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF7FB] border border-[#E2E8F0] flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#0EA5E9] mt-0.5 shrink-0" />
            <p className="text-sm text-[#334155]">
              Every cancer diagnosis is unique. Please consult your multidisciplinary oncology team
              for personalized advice regarding surgery, systemic therapy, or radiation therapy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
