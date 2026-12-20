import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Microscope,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import {
  getAllCancers,
  getAllTreatments,
  getConsentedTestimonials,
  getPublishedBlogs,
  getPublishedFaqs,
  getSettingsWithAnnouncements,
} from "@/lib/content";
import { EditorialReveal } from "@/components/visuals/EditorialReveal";
import { PrecisionBeamCanvas } from "@/components/visuals/PrecisionBeamCanvas";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { FaqAccordion } from "@/components/ui/FaqAccordion";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const { settings } = getSettingsWithAnnouncements();
  const treatments = getAllTreatments(true);
  const cancers = getAllCancers(true);
  const blogs = getPublishedBlogs().slice(0, 3);
  const faqs = getPublishedFaqs().slice(0, 6);
  const testimonials = getConsentedTestimonials();

  const phone = settings.phone_primary || "+91 99892 59491";
  const telHref = `tel:${phone.replace(/[^+\d]/g, "")}`;
  const whatsappUrl = `https://wa.me/${(settings.whatsapp_number || "919989259491").replace(
    /[^\d]/g,
    ""
  )}?text=${encodeURIComponent(
    "Hello, I would like to book a Radiation Oncology consultation with Dr. Siva Kumar G."
  )}`;

  return (
    <div className="bg-white">
      {/* SECTION 3: CINEMATIC HERO BANNER */}
      <section className="relative overflow-hidden bg-[#FAF8F5] border-b border-[#E6E2DA]">
        <div className="relative max-w-[1440px] mx-auto min-h-[580px] lg:min-h-[680px] flex items-center">
          {/* Background Hero Image (Doctor on right, clean negative space on left) */}
          <div className="absolute inset-0">
            <img
              src={settings.banner_01 || "/images/banners/01-homepage-hero.webp"}
              alt="Dr. Siva Kumar G, HOD and Consultant Radiation Oncologist at Omega Hospitals, Hyderabad"
              className="w-full h-full object-cover object-[72%_20%] sm:object-[78%_20%] lg:object-right"
            />
            {/* Editorial luminance gradient preserving doctor clarity on right & crisp text readability on left */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/92 sm:via-[#FAF8F5]/82 to-transparent lg:w-[68%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5] via-transparent to-transparent sm:hidden" />
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
            <div className="max-w-xl lg:max-w-2xl space-y-6">
              <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#1A5A96]">
                {settings.designation || "HOD & Consultant Radiation Oncologist"} · Omega Hospitals, Hyderabad
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold text-[#0B1F3A] leading-[1.08] tracking-[-0.025em]">
                {settings.hero_heading ||
                  "Advanced Radiation Oncology. Precision in Every Treatment."}
              </h1>

              <p className="text-base sm:text-lg text-[#3E4C5E] leading-relaxed max-w-xl">
                {settings.hero_subheading ||
                  "Personalised cancer care through advanced radiation therapy, precision treatment planning and a compassionate approach."}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/book-appointment"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#1A5A96] transition-colors shadow-sm"
                >
                  <Calendar className="w-4 h-4 text-[#B6914C]" />
                  <span>Book Consultation</span>
                </Link>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#0B1F3A] border border-[#E6E2DA] text-sm font-medium hover:border-[#1A5A96]/40 hover:text-[#1A5A96] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0E7C7B]" />
                  <span>{phone}</span>
                </a>
                <Link
                  href="/treatments"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#1A5A96] hover:text-[#0B1F3A] transition-colors"
                >
                  <span>Explore Technologies</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#3E4C5E] border-t border-[#E6E2DA]/80 max-w-lg">
                <span>
                  <strong className="text-[#0B1F3A]">Qualifications:</strong>{" "}
                  {settings.qualifications || "MBBS, MD (Radiotherapy)"}
                </span>
                <span>
                  <strong className="text-[#0B1F3A]">Hospital:</strong> Omega Hospitals, Banjara Hills
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 & 5: DOCTOR INTRODUCTION & PROFESSIONAL CREDENTIALS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <EditorialReveal className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden bg-[#FAF8F5] border border-[#E6E2DA] p-6 sm:p-8">
                <img
                  src="/images/doctor/dr-siva-kumar-portrait.webp"
                  alt="Dr. Siva Kumar G — MBBS, MD (Radiotherapy), Radiation Oncologist"
                  className="w-full max-w-sm mx-auto rounded-2xl object-cover"
                />
                <div className="mt-6 pt-5 border-t border-[#E6E2DA] flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display font-semibold text-[#0B1F3A]">
                      {settings.doctor_name || "Dr. Siva Kumar G"}
                    </p>
                    <p className="text-xs text-[#4A5568]">
                      {settings.qualifications || "MBBS, MD (Radiotherapy)"}
                    </p>
                  </div>
                  <span className="text-[11px] font-medium uppercase tracking-wider px-3 py-1 rounded-full bg-[#0B1F3A]/5 text-[#0B1F3A]">
                    Radiation Oncology
                  </span>
                </div>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.1} className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E7C7B]">
                Meet Your Specialist
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight">
                Clinical precision guided by clarity, ethics, and human care.
              </h2>
              <p className="text-base text-[#3E4C5E] leading-relaxed">
                Dr. Siva Kumar G serves as{" "}
                <strong className="text-[#0B1F3A]">
                  {settings.designation || "HOD & Consultant Radiation Oncologist"}
                </strong>{" "}
                at{" "}
                <strong className="text-[#0B1F3A]">
                  {settings.hospital_name || "Omega Hospitals, Banjara Hills, Hyderabad"}
                </strong>
                . With {settings.experience_summary?.toLowerCase() || "extensive clinical experience in radiation oncology"},
                he leads precision radiotherapy planning across modern external beam, stereotactic,
                robotic radiosurgery, and image-guided brachytherapy modalities.
              </p>
              <p className="font-editorial italic text-xl text-[#1A5A96] border-l-2 border-[#B6914C] pl-5 py-1">
                &ldquo;Every treatment plan is designed around the person—not just the scan.
                Protecting healthy organs and preserving daily dignity matter as much as targeting
                the tumour.&rdquo;
              </p>

              {/* Credentials Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    icon: GraduationCap,
                    title: "MBBS, MD (Radiotherapy)",
                    desc: "Specialized postgraduate training in Radiation Oncology.",
                  },
                  {
                    icon: Building2,
                    title: "HOD & Consultant",
                    desc: "Department of Radiation Oncology, Omega Hospitals, Hyderabad.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Multidisciplinary Tumour Board",
                    desc: "Collaborative planning with surgical & medical oncologists.",
                  },
                  {
                    icon: Award,
                    title: "Professional Credentials",
                    desc: settings.registration_number || "TSMC Reg. 41909 · AROI Member CM764",
                  },
                ].map((cred, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E6E2DA] flex items-start gap-3.5"
                  >
                    <cred.icon className="w-5 h-5 text-[#1A5A96] mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#0B1F3A]">
                        {cred.title}
                      </h3>
                      <p className="text-xs text-[#3E4C5E] mt-0.5 leading-relaxed">{cred.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1A5A96] hover:text-[#0B1F3A] transition-colors"
                >
                  <span>Read Full Professional Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* SECTION 6: RADIATION ONCOLOGY OVERVIEW + THREE.JS VISUALIZATION */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5] border-y border-[#E6E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <EditorialReveal className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1A5A96]">
                Precision Radiation Oncology
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight">
                Sub-millimeter beam sculpting that respects healthy anatomy.
              </h2>
              <p className="text-base text-[#3E4C5E] leading-relaxed">
                Modern radiation therapy combines multi-modality imaging (CT, MRI, PET-CT),
                computer-optimized intensity modulation, and real-time motion tracking to deliver
                curative or symptom-relieving doses with extraordinary conformality.
              </p>
              <ul className="space-y-3 text-sm text-[#0B1F3A]">
                {[
                  "Individualized 3D target and organ-at-risk contouring",
                  "Daily image guidance (IGRT) verifying internal alignment before delivery",
                  "Motion management for breathing-sensitive chest and abdominal tumours",
                  "Independent medical physics quality assurance prior to every treatment",
                ].map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0E7C7B] mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/radiation-oncology"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#1A5A96] transition-colors"
                >
                  <span>Explore Radiation Oncology</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-3xl bg-white border border-[#E6E2DA] overflow-hidden shadow-sm">
                <div className="h-[340px] sm:h-[380px] relative bg-gradient-to-b from-[#FAF8F5] to-white">
                  <PrecisionBeamCanvas />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-4 py-2.5 rounded-2xl bg-white/90 backdrop-blur border border-[#E6E2DA] text-xs text-[#3E4C5E]">
                    <span className="font-medium text-[#0B1F3A]">
                      Interactive 3D Multi-Angle Beam Convergence
                    </span>
                    <span className="text-[#0E7C7B] font-medium">IMRT · VMAT · SRS</span>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>

          {/* Full-width Banner 02 Showcase */}
          <EditorialReveal>
            <div className="relative rounded-3xl overflow-hidden border border-[#E6E2DA] bg-white">
              <img
                src={settings.banner_02 || "/images/banners/02-radiation-oncology.webp"}
                alt="Advanced modern linear accelerator radiation oncology treatment suite"
                className="w-full h-[260px] sm:h-[380px] lg:h-[440px] object-cover"
              />
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0E7C7B]">
                    Modern Clinical Environment
                  </p>
                  <p className="font-display text-lg sm:text-xl font-semibold text-[#0B1F3A] mt-1">
                    Outpatient, non-invasive precision radiotherapy designed for patient comfort.
                  </p>
                </div>
                <Link
                  href="/patient-guide"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#1A5A96] hover:text-[#0B1F3A] shrink-0"
                >
                  <span>What to Expect</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* SECTION 7: ADVANCED RADIATION TREATMENT TECHNOLOGIES */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1A5A96]">
                Treatment Modalities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
                Advanced Radiation Treatment Technologies
              </h2>
              <p className="text-base text-[#3E4C5E]">
                Every modality is selected strictly according to clinical evidence, tumour
                geometry, and organ-sparing safety requirements.
              </p>
            </div>
            <Link
              href="/treatments"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1A5A96] hover:text-[#0B1F3A] shrink-0"
            >
              <span>View All {treatments.length} Technologies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {treatments.slice(0, 9).map((t) => (
              <Link
                key={t.slug}
                href={`/treatments/${t.slug}`}
                className="editorial-card rounded-2xl p-6 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0E7C7B]">
                    {t.category}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#0B1F3A] group-hover:text-[#1A5A96] transition-colors">
                    {t.name}
                  </h3>
                  <p className="text-sm text-[#3E4C5E] leading-relaxed">{t.summary}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E6E2DA]/70 flex items-center justify-between text-xs font-medium text-[#1A5A96]">
                  <span>Learn how it works</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: CANCER TYPES TREATED */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5] border-y border-[#E6E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E7C7B]">
                Site-Specific Oncology Education
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
                Cancer Types Treated with Precision Radiotherapy
              </h2>
              <p className="text-base text-[#3E4C5E] max-w-2xl">
                Radiation therapy is not appropriate for every patient or every stage. Each care
                plan is evaluated carefully alongside surgical and medical oncology colleagues.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                href="/cancers"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1A5A96] hover:text-[#0B1F3A]"
              >
                <span>Explore All {cancers.length} Cancer Guides</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {cancers.map((c) => (
              <Link
                key={c.slug}
                href={`/cancers/${c.slug}`}
                className="editorial-card rounded-2xl p-5 flex flex-col justify-between group"
              >
                <div>
                  <h3 className="font-display text-base font-semibold text-[#0B1F3A] group-hover:text-[#1A5A96] transition-colors">
                    {c.name}
                  </h3>
                  <p className="text-xs text-[#3E4C5E] mt-2 leading-relaxed line-clamp-3">
                    {c.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#0E7C7B]">
                  <span>Read guide</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: WHY CHOOSE DR. SIVA KUMAR G */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B6914C]">
              Clinical Philosophy
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
              Why Patients &amp; Families Trust Dr. Siva Kumar G
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Microscope,
                title: "Evidence-Based Precision",
                desc: "Every contour, beam angle, and dose constraint follows international RTOG and ESTRO standards.",
              },
              {
                icon: Stethoscope,
                title: "Multidisciplinary Coordination",
                desc: "Close collaboration with surgical and medical oncologists ensures balanced, unbiased treatment sequencing.",
              },
              {
                icon: HeartHandshake,
                title: "Compassionate Communication",
                desc: "Clear, unhurried explanations in plain language so patients and families feel informed at every step.",
              },
              {
                icon: Sparkles,
                title: "Organ-Sparing Focus",
                desc: "Dedicated cardiac, salivary, neural, and pelvic sparing techniques to protect long-term quality of life.",
              },
            ].map((item, idx) => (
              <EditorialReveal key={idx} delay={idx * 0.06}>
                <div className="h-full p-6 rounded-2xl bg-[#FAF8F5] border border-[#E6E2DA] space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E6E2DA] flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-[#1A5A96]" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#0B1F3A]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#3E4C5E] leading-relaxed">{item.desc}</p>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 & 11: TREATMENT JOURNEY & PATIENT INFORMATION */}
      <section className="py-20 lg:py-28 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B6914C]">
                Step-by-Step Patient Journey
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
                A calm, guided pathway from first consultation to recovery.
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Knowing exactly what happens next removes much of the anxiety surrounding radiation
                therapy. Our team walks beside you through every phase.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/patient-guide"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#0B1F3A] text-sm font-medium hover:bg-[#FAF8F5] transition-colors"
                >
                  <span>Read Complete Patient Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white/15">
                <img
                  src={settings.banner_04 || "/images/banners/04-patient-care.webp"}
                  alt="Dr. Siva Kumar G in a compassionate consultation with a patient and family"
                  className="w-full h-[260px] sm:h-[320px] object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              ["01", "First Consultation", "Review of biopsy, scans, and multidisciplinary treatment options."],
              ["02", "CT Simulation", "Painless positioning scan and custom immobilization setup."],
              ["03", "Precision Planning", "3D contouring, dosimetry optimization, and medical physics QA."],
              ["04", "Daily Sessions", "10–20 minute painless outpatient visits with weekly reviews."],
              ["05", "Follow-Up Care", "Structured recovery guidance and long-term surveillance."],
            ].map(([num, title, desc]) => (
              <div
                key={num}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2.5"
              >
                <span className="text-xs font-semibold tracking-widest text-[#B6914C]">{num}</span>
                <h3 className="font-display text-base font-semibold text-white">{title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12 & 13: EXPERIENCE, ACHIEVEMENTS & CONSENTED PATIENT TESTIMONIALS */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5] border-b border-[#E6E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-[#E6E2DA] bg-white">
                <img
                  src={settings.banner_05 || "/images/banners/05-cancer-treatment.webp"}
                  alt="Precision radiation oncology and multidisciplinary cancer care"
                  className="w-full h-[280px] sm:h-[340px] object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1A5A96]">
                Leadership &amp; Clinical Governance
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight">
                Dedicated to clinical excellence, education, and community awareness.
              </h2>
              <p className="text-base text-[#3E4C5E] leading-relaxed">
                As Head of Department at Omega Hospitals, Hyderabad, Dr. Siva Kumar G combines
                advanced technological leadership with continuous medical education, cancer
                screening awareness, and ethical patient advocacy across Telangana and Andhra Pradesh.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-[#E6E2DA]">
                  <p className="font-display text-lg font-semibold text-[#0B1F3A]">
                    13+ Modalities
                  </p>
                  <p className="text-xs text-[#3E4C5E] mt-1">
                    External beam, stereotactic, motion-gated &amp; brachytherapy care
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-[#E6E2DA]">
                  <p className="font-display text-lg font-semibold text-[#0B1F3A]">
                    Tumour Board Led
                  </p>
                  <p className="text-xs text-[#3E4C5E] mt-1">
                    Balanced decisions with surgical &amp; medical oncology teams
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Consented Testimonials Module */}
          <div className="rounded-3xl bg-white border border-[#E6E2DA] p-8 sm:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E7C7B]">
                  Patient Voices
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F3A] mt-1">
                  Patient Feedback &amp; Consented Stories
                </h2>
              </div>
              <span className="text-xs px-3.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[#E6E2DA] text-[#3E4C5E]">
                Published only with documented patient consent
              </span>
            </div>

            {testimonials.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((item) => (
                  <blockquote
                    key={item.id}
                    className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E6E2DA] flex flex-col justify-between space-y-4"
                  >
                    <p className="text-sm text-[#0B1F3A] leading-relaxed italic">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <footer className="text-xs text-[#3E4C5E] pt-3 border-t border-[#E6E2DA]">
                      <strong className="text-[#0B1F3A] block">{item.patient_label}</strong>
                      <span>{item.treatment_context}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#E6E2DA] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <p className="text-sm text-[#3E4C5E] max-w-2xl leading-relaxed">
                  To uphold strict medical ethics and patient privacy, testimonials are published
                  here only after explicit written patient consent is verified through our clinic
                  administration.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#1A5A96] hover:text-[#0B1F3A] shrink-0"
                >
                  <span>Share Consented Feedback</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 14: EDUCATIONAL BLOG ARTICLES */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1A5A96]">
                Patient Education Library
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
                Latest Oncology Insights &amp; Guides
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1A5A96] hover:text-[#0B1F3A]"
            >
              <span>View All Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogs.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="editorial-card rounded-2xl overflow-hidden flex flex-col group"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#FAF8F5]">
                  <img
                    src={post.featured_image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0E7C7B]">
                      {post.category}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[#0B1F3A] group-hover:text-[#1A5A96] transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#3E4C5E] leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A5A96]">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 15: FAQS */}
      <section className="py-20 lg:py-28 bg-[#FAF8F5] border-y border-[#E6E2DA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E7C7B]">
              Common Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base text-[#3E4C5E]">
              Clear answers to help patients and caregivers prepare with confidence.
            </p>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* SECTION 16 & 17: CONTACT INFORMATION & APPOINTMENT BOOKING */}
      <section id="appointment" className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1A5A96]">
                Schedule a Visit
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B1F3A] leading-tight">
                Book a Consultation or Second Opinion
              </h2>
              <p className="text-base text-[#3E4C5E] leading-relaxed">
                Reach out to schedule an in-person radiation oncology consultation at Omega
                Hospitals, Banjara Hills, Hyderabad.
              </p>

              <div className="space-y-4 pt-2 text-sm text-[#3E4C5E]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#1A5A96] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">Omega Hospitals, Banjara Hills</p>
                    <p>{settings.hospital_address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#0E7C7B] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">Consultation Hours</p>
                    <p>{settings.opd_hours}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#B6914C] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">Direct Desk</p>
                    <p>
                      <a href={telHref} className="text-[#1A5A96] hover:underline">
                        {phone}
                      </a>{" "}
                      · Hospital: {settings.phone_hospital}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF8F5] border border-[#E6E2DA] text-sm font-medium text-[#0B1F3A] hover:border-[#1A5A96]/40"
                >
                  <Phone className="w-4 h-4 text-[#0E7C7B]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0E7C7B] text-white text-sm font-medium hover:bg-[#0B6665]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-[#FAF8F5] border border-[#E6E2DA] p-6 sm:p-8 lg:p-10">
              <h3 className="font-display text-xl font-semibold text-[#0B1F3A] mb-5">
                Online Appointment Request
              </h3>
              <AppointmentForm sourcePage="/" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
