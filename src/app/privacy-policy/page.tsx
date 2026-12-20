import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Patient enquiry privacy and data minimization policy for drsivakumarg.com.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-6">
      <h1 className="font-display text-4xl font-semibold text-[#0B1F3A]">Privacy Policy</h1>
      <p className="text-sm text-[#64748B]">Last updated: December 2026</p>
      <div className="space-y-4 text-sm sm:text-base text-[#3E4C5E] leading-relaxed">
        <p>
          We respect patient and visitor privacy. This website collects only the minimal contact
          information voluntarily submitted through appointment enquiry forms (such as name, phone
          number, optional email, and preferred consultation date) solely for coordinating
          appointments with Dr. Siva Kumar G&apos;s clinic desk.
        </p>
        <p>
          This website is not an electronic medical record (EMR) portal. Please do not submit
          detailed diagnostic reports or sensitive medical records through online web forms; bring
          clinical documents directly to your in-person hospital consultation.
        </p>
        <p>
          Enquiry details are accessible only to authorized clinic staff via role-based secure
          authentication and are never sold or shared with third-party marketers. To request
          deletion of an enquiry record, email contact@drsivakumarg.com.
        </p>
      </div>
    </div>
  );
}
