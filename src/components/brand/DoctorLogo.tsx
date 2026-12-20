import React from "react";

interface DoctorLogoProps {
  variant?: "primary" | "compact" | "mobile" | "mark";
  theme?: "light" | "dark";
  className?: string;
}

/**
 * Original Brand Identity for Dr. Siva Kumar G (Radiation Oncology).
 * Styled with the signature #9B528F Orchid Plum -> #8B5CF6 Violet & #0EA5E9 Sky palette.
 */
export function DoctorLogo({
  variant = "compact",
  theme = "light",
  className = "",
}: DoctorLogoProps) {
  const isDark = theme === "dark";
  const primaryText = isDark ? "text-white" : "text-[#0F172A]";
  const subText = isDark ? "text-slate-300" : "text-[#64748B]";
  const iconSize = variant === "primary" ? 44 : variant === "mobile" ? 34 : 38;
  const gradId = `sg-grad-${variant}-${theme}`;

  const Mark = (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9B528F" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#${gradId})`} />
      <circle
        cx="32"
        cy="32"
        r="21"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="2.2"
        strokeDasharray="11 5"
      />
      <circle cx="32" cy="32" r="13.5" stroke="#0EA5E9" strokeWidth="2.2" />
      <path
        d="M32 7V16M32 48V57M7 32H16M48 32H57"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="32" r="4.5" fill="#FFFFFF" />
    </svg>
  );

  if (variant === "mark") {
    return <span className={`inline-flex items-center ${className}`}>{Mark}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      {Mark}
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display font-semibold tracking-tight ${primaryText} ${
            variant === "primary"
              ? "text-lg sm:text-xl"
              : variant === "mobile"
              ? "text-[15px]"
              : "text-base"
          }`}
        >
          Dr. Siva Kumar G
        </span>
        <span
          className={`uppercase tracking-[0.14em] font-medium ${subText} ${
            variant === "primary"
              ? "text-[10px]"
              : variant === "mobile"
              ? "text-[9px]"
              : "text-[9.5px]"
          }`}
        >
          {variant === "mobile"
            ? "Radiation Oncology"
            : "MBBS, MD · Radiation Oncology"}
        </span>
      </span>
    </span>
  );
}
