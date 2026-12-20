import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllTreatments } from "@/lib/content";

export const metadata: Metadata = {
  title: "Radiation Treatment Technologies | IMRT, IGRT, VMAT, SRS, SBRT, CyberKnife",
  description:
    "Explore all 13 precision radiation oncology treatment technologies offered under Dr. Siva Kumar G in Hyderabad.",
  alternates: { canonical: "https://drsivakumarg.com/treatments" },
};

export const dynamic = "force-dynamic";

export default function TreatmentsHubPage() {
  const treatments = getAllTreatments(true);
  const categories = Array.from(new Set(treatments.map((t) => t.category)));

  return (
    <div className="bg-white">
      <section className="bg-[#FAF7FB] border-b border-[#E2E8F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] flex items-center gap-2">
            <Link href="/" className="hover:text-[#0F172A]">Home</Link>
            <span>/</span>
            <span className="text-[#0F172A] font-medium">Treatment Technologies</span>
          </nav>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F172A]">
            Radiation Treatment Technologies
          </h1>
          <p className="text-base text-[#334155] max-w-3xl leading-relaxed">
            Explore our comprehensive spectrum of external beam, stereotactic, robotic radiosurgery,
            motion-managed, and internal brachytherapy techniques. Clinical suitability is
            determined individually during consultation.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {categories.map((cat) => (
            <div key={cat} className="space-y-6">
              <div className="border-b border-[#E2E8F0] pb-3">
                <h2 className="font-display text-2xl font-semibold text-[#0F172A]">{cat}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {treatments
                  .filter((t) => t.category === cat)
                  .map((t) => (
                    <Link
                      key={t.slug}
                      href={`/treatments/${t.slug}`}
                      className="editorial-card rounded-2xl overflow-hidden flex flex-col group"
                    >
                      <div className="aspect-[16/9] bg-[#FAF7FB] overflow-hidden">
                        <img
                          src={t.hero_image}
                          alt={t.name}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h3 className="font-display text-lg font-semibold text-[#0F172A] group-hover:text-[#9B528F]">
                            {t.name}
                          </h3>
                          <p className="text-sm text-[#334155] leading-relaxed">{t.summary}</p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9B528F]">
                          <span>Read Complete Guide</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
