"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { DoctorLogo } from "@/components/brand/DoctorLogo";

interface SiteFooterProps {
  settings: Record<string, string>;
}

export function SiteFooter({ settings }: SiteFooterProps) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const phone = settings.phone_primary || "+91 99892 59491";
  const hospitalPhone = settings.phone_hospital || "040 2555 2555";
  const whatsapp = settings.whatsapp_number || "919989259491";
  const email = settings.email_primary || "contact@drsivakumarg.com";
  const address =
    settings.hospital_address ||
    "L/276A, Road No. 12, MLA Colony, Banjara Hills, Hyderabad, Telangana 500034";
  const opd =
    settings.opd_hours ||
    "Monday – Saturday: 10:00 AM – 4:00 PM";

  const whatsappUrl = `https://wa.me/${whatsapp.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
    "Hello, I would like to enquire about a Radiation Oncology consultation with Dr. Siva Kumar G."
  )}`;

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <DoctorLogo variant="primary" theme="dark" />
            <p className="text-sm leading-relaxed text-slate-300/90 max-w-sm">
              {settings.designation || "HOD & Consultant Radiation Oncologist"} at{" "}
              {settings.hospital_name || "Omega Hospitals, Banjara Hills, Hyderabad"}.
              Dedicated to evidence-based, precision radiation therapy and compassionate
              multidisciplinary cancer care.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-medium transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Enquiry</span>
              </a>
              <Link
                href="/book-appointment"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 hover:bg-white/10 text-white text-xs font-medium transition-colors"
              >
                <span>Book Consultation</span>
              </Link>
            </div>
            {/* Social Links (rendered when configured in CMS) */}
            <div className="flex items-center gap-4 pt-2 text-xs text-slate-400">
              {settings.social_instagram && (
                <a href={settings.social_instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Instagram
                </a>
              )}
              {settings.social_facebook && (
                <a href={settings.social_facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Facebook
                </a>
              )}
              {settings.social_youtube && (
                <a href={settings.social_youtube} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  YouTube
                </a>
              )}
              {settings.social_linkedin && (
                <a href={settings.social_linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  LinkedIn
                </a>
              )}
            </div>
          </div>

          {/* Treatment Technologies */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5CF6]">
              Radiation Technologies
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ["/treatments/imrt", "IMRT Radiation Therapy"],
                ["/treatments/igrt", "IGRT Image-Guided Therapy"],
                ["/treatments/rapidarc-vmat", "RapidArc / VMAT"],
                ["/treatments/srs", "SRS Stereotactic Radiosurgery"],
                ["/treatments/sbrt", "SBRT Body Radiotherapy"],
                ["/treatments/icrt", "ICRT / Brachytherapy"],
                ["/treatments/cyberknife", "CyberKnife Radiosurgery"],
                ["/treatments", "View All 13 Technologies →"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Resources */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5CF6]">
              Patient Care
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ["/about", "About Dr. Siva Kumar G"],
                ["/radiation-oncology", "Radiation Oncology"],
                ["/cancers", "Cancer Types Treated"],
                ["/patient-guide", "Patient Journey Guide"],
                ["/blog", "Educational Articles"],
                ["/contact", "Contact & Directions"],
                ["/medical-disclaimer", "Medical Disclaimer"],
                ["/privacy-policy", "Privacy Policy"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8B5CF6]">
              Consultation Desk
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8B5CF6] mt-0.5 shrink-0" />
                <span>{address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                <span>
                  <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="hover:text-white">
                    {phone}
                  </a>{" "}
                  ·{" "}
                  <a href={`tel:${hospitalPhone.replace(/[^+\d]/g, "")}`} className="hover:text-white">
                    {hospitalPhone}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0EA5E9] shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white break-all">
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#8B5CF6] mt-0.5 shrink-0" />
                <span>{opd}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Medical Disclaimer & Copyright */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
          <p className="max-w-3xl leading-relaxed">
            <strong className="text-slate-200">Medical Information Notice:</strong> Content on
            this website is for patient education and does not replace an individualized clinical
            consultation or multidisciplinary tumour board evaluation.
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <span>© {new Date().getFullYear()} Dr. Siva Kumar G</span>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
