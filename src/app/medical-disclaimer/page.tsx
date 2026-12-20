import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description: "Educational medical content disclaimer for drsivakumarg.com.",
};

export default function MedicalDisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-6">
      <h1 className="font-display text-4xl font-semibold text-[#0B1F3A]">Medical Disclaimer</h1>
      <div className="space-y-4 text-sm sm:text-base text-[#3E4C5E] leading-relaxed">
        <p>
          All educational content on drsivakumarg.com—including articles on radiation oncology
          techniques, cancer types, and treatment preparation—is intended strictly for general
          patient education and awareness.
        </p>
        <p>
          Information on this website does not constitute medical advice, diagnosis, or a guarantee
          of clinical outcomes. Radiation therapy is not appropriate for every patient or every
          cancer stage. All treatment recommendations are made individually following in-person
          clinical evaluation and multidisciplinary tumour board review.
        </p>
        <p>
          In case of a medical emergency, please contact your nearest hospital emergency department
          immediately.
        </p>
      </div>
    </div>
  );
}
