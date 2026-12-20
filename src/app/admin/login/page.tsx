"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, AlertCircle, ArrowLeft } from "lucide-react";
import { DoctorLogo } from "@/components/brand/DoctorLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@drsivakumarg.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#E6E2DA] shadow-sm p-8 sm:p-10 space-y-6">
        <div className="flex flex-col items-center text-center space-y-3">
          <DoctorLogo variant="compact" theme="light" />
          <div className="pt-2">
            <h1 className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Clinic Administration Portal
            </h1>
            <p className="text-xs text-[#64748B] mt-1">
              CMS, Blog Publishing, Appointment Manager &amp; CRM
            </p>
          </div>
        </div>

        {error && (
          <div role="alert" className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-medium text-[#0B1F3A] mb-1.5">
              Staff Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#E6E2DA] px-4 py-2.5 text-sm text-[#0B1F3A] focus:border-[#1A5A96] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="block text-xs font-medium text-[#0B1F3A] mb-1.5">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full rounded-xl border border-[#E6E2DA] px-4 py-2.5 text-sm text-[#0B1F3A] focus:border-[#1A5A96] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#1A5A96] disabled:opacity-60 transition-colors"
          >
            <Lock className="w-4 h-4 text-[#B6914C]" />
            <span>{loading ? "Signing in..." : "Sign In to Dashboard"}</span>
          </button>
        </form>

        <div className="pt-4 border-t border-[#E6E2DA] flex items-center justify-between text-xs text-[#64748B]">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-[#0B1F3A]">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Website
          </Link>
          <span>Role-Based Access Control</span>
        </div>
      </div>
    </div>
  );
}
