import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, CheckCircle2 } from "lucide-react";
import { AppointmentForm } from "@/components/forms/AppointmentForm";

export const metadata: Metadata = {
  title: "Book Appointment | Dr. Siva Kumar G — Radiation Oncologist Hyderabad",
  description:
    "Book an in-person Radiation Oncology consultation or second opinion with Dr. Siva Kumar G at Omega Hospitals, Banjara Hills, Hyderabad.",
  alternates: { canonical: "https://drsivakumarg.com/book-appointment" },
};

export default function BookAppointmentPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#FAF7FB] border-b border-[#E2E8F0] py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] flex items-center gap-2">
            <Link href="/" className="hover:text-[#0F172A]">Home</Link>
            <span>/</span>
            <span className="text-[#0F172A] font-medium">Book Appointment</span>
          </nav>
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0EA5E9]">
            <Calendar className="w-4 h-4" />
            <span>Omega Hospitals, Banjara Hills, Hyderabad</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F172A]">
            Book a Consultation
          </h1>
          <p className="text-base text-[#334155]">
            Complete the brief form below and our consultation coordinator will confirm your
            appointment slot promptly.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-3xl bg-[#FAF7FB] border border-[#E2E8F0] p-6 sm:p-10">
            <AppointmentForm sourcePage="/book-appointment" />
          </div>

          <div className="p-6 rounded-2xl border border-[#E2E8F0] bg-white space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#0F172A]">
              What to Bring to Your Appointment
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#334155]">
              {[
                "Biopsy & histopathology reports",
                "Recent CT, MRI, or PET-CT scans & reports",
                "Prior surgery or chemotherapy summaries",
                "Current list of medications",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
