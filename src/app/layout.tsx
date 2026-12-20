import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSettingsWithAnnouncements } from "@/lib/content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://drsivakumarg.com"),
  title: "Dr. Siva Kumar G | Radiation Oncologist in Hyderabad — Omega Hospitals",
  description:
    "Official website of Dr. Siva Kumar G (MBBS, MD Radiotherapy), HOD & Consultant Radiation Oncologist at Omega Hospitals, Hyderabad. Precision IMRT, IGRT, RapidArc/VMAT, SRS, SRT, SBRT, ICRT & CyberKnife Radiosurgery.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://drsivakumarg.com",
    siteName: "Dr. Siva Kumar G — Radiation Oncology",
    title: "Dr. Siva Kumar G | Advanced Radiation Oncology in Hyderabad",
    description:
      "Personalised cancer care through advanced radiation therapy, precision treatment planning, and a compassionate approach at Omega Hospitals, Hyderabad.",
    images: [{ url: "/images/banners/01-homepage-hero.webp", width: 1920, height: 1080 }],
  },
  robots: { index: true, follow: true },
};

export const dynamic = "force-dynamic";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { settings, announcements } = getSettingsWithAnnouncements();

  const physicianSchema = {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: settings.doctor_name || "Dr. Siva Kumar G",
    url: "https://drsivakumarg.com",
    image: "https://drsivakumarg.com/images/doctor/dr-siva-kumar-portrait.webp",
    medicalSpecialty: "RadiationOncology",
    description: `${settings.designation} (${settings.qualifications}) at ${settings.hospital_name}.`,
    telephone: settings.phone_primary,
    email: settings.email_primary,
    worksFor: {
      "@type": "Hospital",
      name: "Omega Hospitals, Banjara Hills",
      address: {
        "@type": "PostalAddress",
        streetAddress: "L/276A, Road No. 12, MLA Colony, Banjara Hills",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500034",
        addressCountry: "IN",
      },
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#0B1F3A] antialiased">
        <JsonLd data={physicianSchema} />

        {settings.ga4_id && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${settings.ga4_id}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${settings.ga4_id}');`}
            </Script>
          </>
        )}

        <SiteHeader
          phonePrimary={settings.phone_primary || "+91 99892 59491"}
          announcementItems={announcements}
        />

        <main className="flex-1">{children}</main>

        <SiteFooter settings={settings} />
      </body>
    </html>
  );
}
