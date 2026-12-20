"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Calendar, Menu, X, ChevronDown } from "lucide-react";
import { DoctorLogo } from "@/components/brand/DoctorLogo";

interface SiteHeaderProps {
  phonePrimary: string;
  announcementItems: string[];
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/radiation-oncology", label: "Radiation Oncology" },
  { href: "/treatments", label: "Technologies" },
  { href: "/cancers", label: "Cancer Types" },
  { href: "/patient-guide", label: "Patient Guide" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ phonePrimary, announcementItems }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const telHref = `tel:${phonePrimary.replace(/[^+\d]/g, "")}`;
  const items =
    announcementItems.length > 0
      ? announcementItems
      : ["Precision Radiation Oncology Consultations · Omega Hospitals, Banjara Hills, Hyderabad"];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Slim Announcement Bar */}
      <div className="bg-[#0B1F3A] text-white/90 text-xs py-2 overflow-hidden border-b border-white/10">
        <div className="announcement-track items-center gap-10">
          {[...items, ...items].map((text, idx) => (
            <span key={idx} className="inline-flex items-center gap-3 whitespace-nowrap px-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B6914C]" aria-hidden="true" />
              <span className="tracking-wide font-normal">{text}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Navigation */}
      <div className="glass-nav border-b border-[#E6E2DA]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Dr. Siva Kumar G — Radiation Oncology Home"
            className="shrink-0"
          >
            <span className="hidden sm:inline-flex">
              <DoctorLogo variant="compact" theme="light" />
            </span>
            <span className="inline-flex sm:hidden">
              <DoctorLogo variant="mobile" theme="light" />
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-0.5">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-2.5 py-2 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "text-[#1A5A96] bg-[#1A5A96]/8"
                      : "text-[#0B1F3A]/80 hover:text-[#0B1F3A] hover:bg-[#FAF8F5]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-medium text-[#0B1F3A] border border-[#E6E2DA] bg-white hover:border-[#1A5A96]/40 hover:text-[#1A5A96] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#0E7C7B]" />
              <span>{phonePrimary}</span>
            </a>
            <Link
              href="/book-appointment"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium bg-[#0B1F3A] text-white hover:bg-[#1A5A96] transition-colors shadow-sm"
            >
              <Calendar className="w-3.5 h-3.5 text-[#B6914C]" />
              <span>Book Appointment</span>
            </Link>
          </div>

          {/* Mobile Quick Actions */}
          <div className="flex xl:hidden items-center gap-2">
            <a
              href={telHref}
              aria-label="Call Dr. Siva Kumar G clinic"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#E6E2DA] bg-white text-[#0B1F3A]"
            >
              <Phone className="w-4 h-4 text-[#0E7C7B]" />
            </a>
            <Link
              href="/book-appointment"
              className="md:hidden inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-[#0B1F3A] text-white"
            >
              Book
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E6E2DA] bg-white text-[#0B1F3A] hover:bg-[#FAF8F5]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-b border-[#E6E2DA] shadow-xl">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium ${
                    active
                      ? "bg-[#FAF8F5] text-[#1A5A96]"
                      : "text-[#0B1F3A] hover:bg-[#FAF8F5]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown className="w-4 h-4 -rotate-90 text-slate-400" />
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#E6E2DA] grid grid-cols-2 gap-2.5">
              <a
                href={telHref}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-[#E6E2DA] text-sm font-medium text-[#0B1F3A]"
              >
                <Phone className="w-4 h-4 text-[#0E7C7B]" />
                <span>Call Clinic</span>
              </a>
              <Link
                href="/book-appointment"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#0B1F3A] text-white text-sm font-medium"
              >
                <Calendar className="w-4 h-4 text-[#B6914C]" />
                <span>Book Visit</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
