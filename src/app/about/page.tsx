import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Award, Building2, Calendar, CheckCircle2, GraduationCap, HeartHandshake, ShieldCheck } from "lucide-react";
import { getAllTreatments, getSettingsWithAnnouncements } from "@/lib/content";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "About Dr. Siva Kumar G | Radiation Oncologist in Hyderabad",
  description:
    "Professional profile, qualifications (MBBS, MD Radiotherapy), clinical leadership, and patient-care philosophy of Dr. Siva Kumar G at Omega Hospitals, Hyderabad.",
  alternates: { canonical: "https://drsivakumarg.com/about" },
};

export const dynamic = "force-dynamic";

export default function AboutPage() {
  const { settings } = getSettingsWithAnnouncements();
  const treatments = getAllTreatments(true);

  return (
    <div className="bg-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://drsivakumarg.com/" },
            { "@type": "ListItem", position: 2, name: "About Dr. Siva Kumar G", item: "https://drsivakumarg.com/about" },
          ],
        }}
      />

      {/* Header */}
      <section className="bg-[#FAF8F5] border-b border-[#E6E2DA] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] flex items-center gap-2">
              <Link href="/" className="hover:text-[#0B1F3A]">Home</Link>
              <span>/</span>
              <span className="text-[#0B1F3A] font-medium">About Dr. Siva Kumar G</span>
            </nav>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1A5A96]">
              {settings.designation || "HOD & Consultant Radiation Oncologist"}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0B1F3A] leading-tight">
              {settings.doctor_name || "Dr. Siva Kumar G"}
            </h1>
            <p className="text-lg font-medium text-[#0E7C7B]">
              {settings.qualifications || "MBBS, MD (Radiotherapy)"} · {settings.hospital_name || "Omega Hospitals, Banjara Hills, Hyderabad"}
            </p>
            <p className="text-base text-[#3E4C5E] leading-relaxed">
              Dr. Siva Kumar G is a senior Radiation Oncologist dedicated to precision,
              evidence-based cancer care. As Head of the Department of Radiation Oncology at Omega
              Hospitals, Hyderabad, he specializes in individualized radiotherapy planning across
              modern conformal, image-guided, stereotactic, and brachytherapy modalities.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#1A5A96] transition-colors"
              >
                <Calendar className="w-4 h-4 text-[#B6914C]" />
                <span>Book a Consultation</span>
              </Link>
              <Link
                href="/treatments"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#E6E2DA] text-[#0B1F3A] text-sm font-medium hover:border-[#1A5A96]/40"
              >
                <span>View Clinical Technologies</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-[#E6E2DA] p-6 sm:p-8 shadow-sm">
              <img
                src="/images/doctor/dr-siva-kumar-portrait.webp"
                alt="Dr. Siva Kumar G, MBBS, MD (Radiotherapy)"
                className="w-full max-w-sm mx-auto rounded-2xl object-cover"
              />
              <div className="mt-5 pt-4 border-t border-[#E6E2DA] text-xs text-[#3E4C5E] space-y-1">
                <p className="font-semibold text-[#0B1F3A]">Registrations &amp; Memberships</p>
                <p>{settings.registration_number || "TSMC Reg. 41909 · AROI Member CM764"}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications & Leadership */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-2xl bg-[#FAF8F5] border border-[#E6E2DA] space-y-3">
            <GraduationCap className="w-6 h-6 text-[#1A5A96]" />
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">Academic Foundation</h2>
            <ul className="text-sm text-[#3E4C5E] space-y-2">
              <li><strong className="text-[#0B1F3A]">MBBS</strong> — Undergraduate Medical Degree</li>
              <li><strong className="text-[#0B1F3A]">MD (Radiotherapy)</strong> — Postgraduate Specialization in Radiation Oncology</li>
            </ul>
          </div>

          <div className="p-7 rounded-2xl bg-[#FAF8F5] border border-[#E6E2DA] space-y-3">
            <Building2 className="w-6 h-6 text-[#0E7C7B]" />
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">Hospital Leadership</h2>
            <p className="text-sm text-[#3E4C5E] leading-relaxed">
              Serves as <strong className="text-[#0B1F3A]">{settings.designation}</strong> at{" "}
              <strong className="text-[#0B1F3A]">{settings.hospital_name}</strong>, overseeing
              clinical radiotherapy protocols, physics quality governance, and multidisciplinary
              tumour board consultations.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-[#FAF8F5] border border-[#E6E2DA] space-y-3">
            <HeartHandshake className="w-6 h-6 text-[#B6914C]" />
            <h2 className="font-display text-lg font-semibold text-[#0B1F3A]">Care Philosophy</h2>
            <p className="text-sm text-[#3E4C5E] leading-relaxed">
              Ethical, patient-centred communication—explaining when radiation is beneficial, when
              other modalities are preferable, and how healthy organ function is protected at every
              session.
            </p>
          </div>
        </div>
      </section>

      {/* Clinical Expertise */}
      <section className="py-16 lg:py-24 bg-[#FAF8F5] border-y border-[#E6E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E7C7B]">
              Clinical Scope
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
              Areas of Radiation Oncology Expertise
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {treatments.map((t) => (
              <Link
                key={t.slug}
                href={`/treatments/${t.slug}`}
                className="p-4 rounded-xl bg-white border border-[#E6E2DA] hover:border-[#1A5A96]/40 flex items-center gap-3 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0E7C7B] shrink-0" />
                <span className="text-sm font-medium text-[#0B1F3A]">{t.name}</span>
              </Link>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E6E2DA] flex items-start gap-4">
            <ShieldCheck className="w-5 h-5 text-[#1A5A96] mt-0.5 shrink-0" />
            <p className="text-xs sm:text-sm text-[#3E4C5E] leading-relaxed">
              <strong className="text-[#0B1F3A]">Verification &amp; Clinical Transparency:</strong>{" "}
              All qualifications, institutional affiliations, and treatment modalities displayed on
              this website are maintained through the clinic&apos;s verified CMS. Individual treatment
              eligibility and equipment availability are confirmed during clinical consultation.
            </p>
          </div>
        </div>
      </section>

      {/* Academic & Community Engagement */}
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Award className="w-8 h-8 text-[#B6914C] mx-auto" />
          <h2 className="font-display text-3xl font-semibold text-[#0B1F3A]">
            Committed to Continuing Medical Education &amp; Cancer Awareness
          </h2>
          <p className="text-base text-[#3E4C5E] leading-relaxed max-w-3xl mx-auto">
            Beyond hospital-based precision radiotherapy, Dr. Siva Kumar G actively participates in
            continuing medical education (CME) programs, multidisciplinary oncology discussions, and
            early-detection cancer awareness initiatives across Telangana and Andhra Pradesh.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#1A5A96]"
            >
              <span>Schedule a Consultation</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
