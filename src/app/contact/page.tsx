import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getSettingsWithAnnouncements } from "@/lib/content";
import { AppointmentForm } from "@/components/forms/AppointmentForm";

export const metadata: Metadata = {
  title: "Contact Dr. Siva Kumar G | Omega Hospitals, Banjara Hills, Hyderabad",
  description:
    "Contact Dr. Siva Kumar G for Radiation Oncology consultations, second opinions, and appointment scheduling at Omega Hospitals, Banjara Hills, Hyderabad.",
  alternates: { canonical: "https://drsivakumarg.com/contact" },
};

export const dynamic = "force-dynamic";

export default function ContactPage() {
  const { settings } = getSettingsWithAnnouncements();
  const phone = settings.phone_primary || "+91 99892 59491";
  const whatsappUrl = `https://wa.me/${(settings.whatsapp_number || "919989259491").replace(
    /[^\d]/g,
    ""
  )}?text=${encodeURIComponent(
    "Hello, I would like to enquire about a Radiation Oncology appointment with Dr. Siva Kumar G."
  )}`;

  return (
    <div className="bg-white">
      <section className="bg-[#FAF7FB] border-b border-[#E2E8F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] flex items-center gap-2">
            <Link href="/" className="hover:text-[#0F172A]">Home</Link>
            <span>/</span>
            <span className="text-[#0F172A] font-medium">Contact</span>
          </nav>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F172A]">
            Contact &amp; Consultation Desk
          </h1>
          <p className="text-base text-[#334155] max-w-2xl">
            Reach out for Radiation Oncology consultations, treatment planning enquiries, or
            second opinions at Omega Hospitals, Banjara Hills, Hyderabad.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-[#FAF7FB] border border-[#E2E8F0] space-y-5 text-sm text-[#334155]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#9B528F] mt-0.5 shrink-0" />
                <div>
                  <h2 className="font-display font-semibold text-[#0F172A]">Hospital Location</h2>
                  <p className="mt-1">{settings.hospital_name}</p>
                  <p className="mt-0.5">{settings.hospital_address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#0EA5E9] mt-0.5 shrink-0" />
                <div>
                  <h2 className="font-display font-semibold text-[#0F172A]">Phone</h2>
                  <p className="mt-1">
                    Direct:{" "}
                    <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="text-[#9B528F] hover:underline">
                      {phone}
                    </a>
                  </p>
                  <p>Hospital Desk: {settings.phone_hospital}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#9B528F] mt-0.5 shrink-0" />
                <div>
                  <h2 className="font-display font-semibold text-[#0F172A]">Email</h2>
                  <a href={`mailto:${settings.email_primary}`} className="text-[#9B528F] hover:underline mt-1 block">
                    {settings.email_primary}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#8B5CF6] mt-0.5 shrink-0" />
                <div>
                  <h2 className="font-display font-semibold text-[#0F172A]">Consultation Hours</h2>
                  <p className="mt-1">{settings.opd_hours}</p>
                </div>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-sm font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp for Appointments</span>
            </a>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-[#FAF7FB] border border-[#E2E8F0] p-6 sm:p-10">
            <h2 className="font-display text-2xl font-semibold text-[#0F172A] mb-5">
              Send an Appointment Enquiry
            </h2>
            <AppointmentForm sourcePage="/contact" />
          </div>
        </div>
      </section>
    </div>
  );
}
