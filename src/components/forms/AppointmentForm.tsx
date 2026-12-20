"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, AlertCircle, Send } from "lucide-react";

interface AppointmentFormProps {
  defaultTreatment?: string;
  sourcePage?: string;
  compact?: boolean;
}

export function AppointmentForm({
  defaultTreatment = "",
  sourcePage = "/",
  compact = false,
}: AppointmentFormProps) {
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [category, setCategory] = useState("New Consultation");
  const [treatmentInterest, setTreatmentInterest] = useState(defaultTreatment);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patient_name: patientName,
          phone,
          email,
          preferred_date: preferredDate,
          category,
          treatment_interest: treatmentInterest,
          message,
          source_page: sourcePage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit request. Please check your details.");
      } else {
        setSubmitted(true);
        setPatientName("");
        setPhone("");
        setEmail("");
        setPreferredDate("");
        setMessage("");
      }
    } catch {
      setError("Network error while submitting your enquiry. Please try calling our desk directly.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#0E7C7B]/30 bg-[#FAF8F5] p-8 text-center space-y-3">
        <CheckCircle2 className="w-11 h-11 text-[#0E7C7B] mx-auto" />
        <h3 className="font-display text-xl font-semibold text-[#0B1F3A]">
          Appointment Request Received
        </h3>
        <p className="text-sm text-[#3E4C5E] max-w-md mx-auto leading-relaxed">
          Thank you for reaching out. Dr. Siva Kumar G&apos;s consultation coordinator will contact
          you shortly to confirm your appointment time at Omega Hospitals, Banjara Hills.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-2 inline-flex items-center px-5 py-2 rounded-full text-xs font-medium bg-[#0B1F3A] text-white hover:bg-[#1A5A96] transition-colors"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
        <div>
          <label htmlFor="patient_name" className="block text-xs font-medium text-[#0B1F3A] mb-1.5">
            Patient / Attendee Name *
          </label>
          <input
            id="patient_name"
            type="text"
            required
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-xl border border-[#E6E2DA] bg-white px-4 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#1A5A96] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="patient_phone" className="block text-xs font-medium text-[#0B1F3A] mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            id="patient_phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-xl border border-[#E6E2DA] bg-white px-4 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#1A5A96] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="patient_email" className="block text-xs font-medium text-[#0B1F3A] mb-1.5">
            Email Address (Optional)
          </label>
          <input
            id="patient_email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full rounded-xl border border-[#E6E2DA] bg-white px-4 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#1A5A96] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="preferred_date" className="block text-xs font-medium text-[#0B1F3A] mb-1.5">
            Preferred Consultation Date
          </label>
          <div className="relative">
            <input
              id="preferred_date"
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full rounded-xl border border-[#E6E2DA] bg-white px-4 py-2.5 text-sm text-[#0B1F3A] focus:border-[#1A5A96] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="enquiry_category" className="block text-xs font-medium text-[#0B1F3A] mb-1.5">
            Enquiry Type
          </label>
          <select
            id="enquiry_category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-[#E6E2DA] bg-white px-4 py-2.5 text-sm text-[#0B1F3A] focus:border-[#1A5A96] focus:outline-none"
          >
            <option value="New Consultation">New Consultation</option>
            <option value="Second Opinion">Second Opinion</option>
            <option value="Radiation Treatment Planning">Radiation Treatment Planning</option>
            <option value="Follow-Up Visit">Follow-Up Visit</option>
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </div>

        <div>
          <label htmlFor="treatment_interest" className="block text-xs font-medium text-[#0B1F3A] mb-1.5">
            Area of Concern / Treatment (Optional)
          </label>
          <input
            id="treatment_interest"
            type="text"
            value={treatmentInterest}
            onChange={(e) => setTreatmentInterest(e.target.value)}
            placeholder="e.g., IMRT, CyberKnife, Breast Cancer"
            className="w-full rounded-xl border border-[#E6E2DA] bg-white px-4 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#1A5A96] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry_message" className="block text-xs font-medium text-[#0B1F3A] mb-1.5">
          Brief Note (Optional — please avoid sharing sensitive medical records here)
        </label>
        <textarea
          id="enquiry_message"
          rows={compact ? 2 : 3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share preferred timing or brief question..."
          className="w-full rounded-xl border border-[#E6E2DA] bg-white px-4 py-2.5 text-sm text-[#0B1F3A] placeholder:text-slate-400 focus:border-[#1A5A96] focus:outline-none resize-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-[11.5px] text-[#64748B] flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-[#B6914C] shrink-0" />
          <span>Only essential contact details are collected to schedule your visit.</span>
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#1A5A96] disabled:opacity-60 transition-colors shadow-sm shrink-0"
        >
          <Send className="w-4 h-4 text-[#B6914C]" />
          <span>{submitting ? "Submitting..." : "Request Appointment"}</span>
        </button>
      </div>
    </form>
  );
}
