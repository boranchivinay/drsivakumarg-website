import React from "react";

interface DoctorLogoProps {
  variant?: "primary" | "compact" | "mobile" | "mark";
  theme?: "light" | "dark";
  className?: string;
}

/**
 * Original Brand Identity for Dr. Siva Kumar G (Radiation Oncology).
 * Symbol: Converging precision beam arcs & protected focal core.
 */
export function DoctorLogo({
  variant = "compact",
  theme = "light",
  className = "",
}: DoctorLogoProps) {
  const isDark = theme === "dark";
  const primaryText = isDark ? "text-white" : "text-[#0B1F3A]";
  const subText = isDark ? "text-slate-300" : "text-[#4A5568]";
  const outerRing = isDark ? "#5BA4E6" : "#1A5A96";
  const innerRing = isDark ? "#2EC4B6" : "#0E7C7B";
  const goldAccent = "#B6914C";
  const markBg = isDark ? "rgba(255,255,255,0.06)" : "#0B1F3A";

  const iconSize = variant === "primary" ? 44 : variant === "mobile" ? 34 : 38;

  const Mark = (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="16" fill={markBg} />
      <circle
        cx="32"
        cy="32"
        r="21"
        stroke={outerRing}
        strokeWidth="2.2"
        strokeDasharray="11 5"
      />
      <circle cx="32" cy="32" r="13.5" stroke={innerRing} strokeWidth="2.2" />
      <path
        d="M32 7V16M32 48V57M7 32H16M48 32H57"
        stroke={goldAccent}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="32" r="4.5" fill={goldAccent} />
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
