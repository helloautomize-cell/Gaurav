import type { PatientGuide } from "@/lib/patient-guides";

type Props = {
  icon: PatientGuide["icon"];
  className?: string;
};

/** Editorial line icons used in place of stock photography on patient-guide pages. */
export default function GuideIcon({ icon, className }: Props) {
  const common = {
    className,
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (icon === "stethoscope") {
    return (
      <svg {...common}>
        <path d="M13 6v10a9 9 0 0 0 18 0V6" />
        <path d="M13 6h-4M35 6h-4" />
        <path d="M22 25v5a8 8 0 0 0 16 0v-3" />
        <circle cx="38" cy="23" r="4" />
        <circle cx="22" cy="25" r="2" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (icon === "team") {
    return (
      <svg {...common}>
        <circle cx="18" cy="15" r="5" />
        <path d="M7 36c1.4-6 5.4-9 11-9s9.6 3 11 9" />
        <circle cx="34" cy="18" r="4" />
        <path d="M31 27c5.2.4 8.7 3.2 10 8" />
        <path d="M13 12c2 1.5 4.4 2.2 7 2" />
      </svg>
    );
  }

  if (icon === "secondOpinion") {
    return (
      <svg {...common}>
        <path d="M8 10h24v18H18l-10 8z" />
        <path d="M32 15h8v18l-7-5h-8" />
        <path d="M14 18h12M14 23h8" />
        <path d="m15 33 2.5 2.5L23 31" />
      </svg>
    );
  }

  if (icon === "planReview") {
    return (
      <svg {...common}>
        <path d="M13 5h17l7 7v31H13z" />
        <path d="M30 5v8h7" />
        <path d="M18 17h12M18 23h12M18 29h7" />
        <circle cx="31" cy="33" r="6" />
        <path d="m35.5 37.5 5 5" />
        <path d="m28.5 33 2 2 3.5-3.5" />
      </svg>
    );
  }

  if (icon === "eligibility") {
    return (
      <svg {...common}>
        <path d="M17 9h-5a2 2 0 0 0-2 2v31a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V11a2 2 0 0 0-2-2h-5" />
        <path d="M17 6h14v7H17z" />
        <path d="m16 23 2.5 2.5L23 21" />
        <path d="M27 23h7" />
        <path d="m16 34 2.5 2.5L23 32" />
        <path d="M27 34h7" />
      </svg>
    );
  }

  if (icon === "withoutSurgery") {
    return (
      <svg {...common}>
        <circle cx="31" cy="24" r="12" />
        <circle cx="31" cy="24" r="6" />
        <circle cx="31" cy="24" r="1.5" fill="currentColor" stroke="none" />
        <path d="M4 24h14" />
        <path d="M6 16l9 4" />
        <path d="M6 32l9-4" />
      </svg>
    );
  }

  if (icon === "treatmentRoom") {
    return (
      <svg {...common}>
        <path d="M13 5h22a2 2 0 0 1 2 2v7H11V7a2 2 0 0 1 2-2z" />
        <path d="M24 17v8" />
        <path d="M17 17l-3 8" />
        <path d="M31 17l3 8" />
        <path d="M13 36a6 6 0 0 1 6-6h10a6 6 0 0 1 6 6" />
        <path d="M5 36h38v6H5z" />
      </svg>
    );
  }

  if (icon === "sideEffects") {
    return (
      <svg {...common}>
        <path d="M24 5l15 6v12c0 9-6.5 16-15 20-8.5-4-15-11-15-20V11z" />
        <path d="M24 31s-7-4.5-7-9.5a4 4 0 0 1 7-2.5 4 4 0 0 1 7 2.5c0 5-7 9.5-7 9.5z" />
      </svg>
    );
  }

  if (icon === "decision") {
    return (
      <svg {...common}>
        <circle cx="24" cy="8" r="2" />
        <path d="M24 10v30" />
        <path d="M14 41h20" />
        <path d="M10 15h28" />
        <path d="M10 15 4 28" />
        <path d="M10 15l6 13" />
        <path d="M4 28a6 6 0 0 0 12 0z" />
        <path d="M38 15l-6 13" />
        <path d="M38 15l6 13" />
        <path d="M32 28a6 6 0 0 0 12 0z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M8 43V15l16-9 16 9v28" />
      <path d="M4 43h40" />
      <path d="M24 18v14M17 25h14" />
      <path d="M13 21h4M31 21h4M13 29h4M31 29h4M13 37h4M31 37h4" />
    </svg>
  );
}
