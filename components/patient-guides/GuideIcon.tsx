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

  if (icon === "threeTechniques") {
    return (
      <svg {...common}>
        <circle cx="19" cy="19" r="11" />
        <circle cx="29" cy="19" r="11" />
        <circle cx="24" cy="29" r="11" />
      </svg>
    );
  }

  if (icon === "mapPin") {
    return (
      <svg {...common}>
        <path d="M24 43s-13-11.5-13-22a13 13 0 0 1 26 0c0 10.5-13 22-13 22z" />
        <circle cx="24" cy="21" r="5" />
      </svg>
    );
  }

  if (icon === "doseShape") {
    return (
      <svg {...common}>
        <path d="M10 26c-2-9 6-17 15-16 10 1 16 9 13 18-3 8-13 12-21 8-4-2-6-5-7-10z" />
        <path d="M18 25c-1-5 3-9 8-8 5 1 7 5 5 9-2 5-9 6-12 2-1-1-1-2-1-3z" />
        <circle cx="25" cy="24" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (icon === "arcTherapy") {
    return (
      <svg {...common}>
        <path d="M6 32A18 18 0 0 1 42 32" />
        <path d="M38 28l4 4 4-4" />
        <path d="M24 14v7" />
        <circle cx="24" cy="30" r="5" />
        <path d="M10 41h28" />
      </svg>
    );
  }

  if (icon === "imageGuide") {
    return (
      <svg {...common}>
        <path d="M6 16V8h8" />
        <path d="M34 8h8v8" />
        <path d="M42 32v8h-8" />
        <path d="M14 40H6v-8" />
        <circle cx="24" cy="24" r="7" />
        <path d="M24 14v6M24 28v6M14 24h6M28 24h6" />
      </svg>
    );
  }

  if (icon === "stereoCompare") {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="4" />
        <path d="M24 20V9M20.8 26.4 10 33M27.2 26.4 38 33" />
        <circle cx="24" cy="6" r="2.5" />
        <circle cx="8" cy="34" r="2.5" />
        <circle cx="40" cy="34" r="2.5" />
      </svg>
    );
  }

  if (icon === "fewerSessions") {
    return (
      <svg {...common}>
        <rect x="7" y="10" width="34" height="31" rx="4" />
        <path d="M7 19h34M15 6v8M33 6v8" />
        <path d="M13 29l3 3 5-6M27 29l3 3 5-6" />
      </svg>
    );
  }

  if (icon === "suitability") {
    return (
      <svg {...common}>
        <circle cx="20" cy="14" r="6" />
        <path d="M8 40c1.2-7 5.5-11 12-11 2.6 0 4.8.6 6.6 1.8" />
        <circle cx="35" cy="34" r="8" />
        <path d="M31.5 34l2.5 2.5 4.5-5" />
      </svg>
    );
  }

  if (icon === "internalExternal") {
    return (
      <svg {...common}>
        <circle cx="28" cy="24" r="13" />
        <path d="M3 24h8M8 20l4 4-4 4" />
        <path d="M28 24l14 14M38 44l6-6" />
        <circle cx="28" cy="24" r="2.5" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (icon === "comfortStay") {
    return (
      <svg {...common}>
        <path d="M5 12v28M5 30h38v10" />
        <circle cx="14" cy="23" r="3.5" />
        <path d="M21 25h14a6 6 0 0 1 6 6v-1H21z" />
        <path d="M30 9c0-2 3-3 4.5-1 1.5-2 4.5-1 4.5 1 0 3-4.5 5-4.5 5S30 12 30 9z" />
      </svg>
    );
  }

  if (icon === "balance") {
    return (
      <svg {...common}>
        <path d="M24 8v32M14 40h20M10 14h28" />
        <path d="M10 14 4 27h12zM38 14l-6 13h12z" />
      </svg>
    );
  }

  if (icon === "ringMachine") {
    return (
      <svg {...common}>
        <rect x="9" y="5" width="22" height="34" rx="5" />
        <circle cx="20" cy="21" r="8" />
        <path d="M3 29h42M6 39h6M28 39h6" />
      </svg>
    );
  }

  if (icon === "versus") {
    return (
      <svg {...common}>
        <circle cx="17" cy="24" r="12" />
        <circle cx="31" cy="24" r="12" />
      </svg>
    );
  }

  if (icon === "precisionTarget") {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="15" />
        <circle cx="24" cy="24" r="7" />
        <circle cx="24" cy="24" r="1.8" fill="currentColor" stroke="none" />
        <path d="M24 4v6M24 38v6M4 24h6M38 24h6" />
      </svg>
    );
  }

  if (icon === "travelRoute") {
    return (
      <svg {...common}>
        <circle cx="10" cy="38" r="3.5" />
        <path d="M13.5 38H26a7 7 0 0 0 0-14h-4a6 6 0 0 1 0-12" strokeDasharray="3 4" />
        <path d="M36 6a7 7 0 0 1 7 7c0 6-7 13-7 13s-7-7-7-13a7 7 0 0 1 7-7z" />
        <circle cx="36" cy="13" r="2.2" />
      </svg>
    );
  }

  if (icon === "questionList") {
    return (
      <svg {...common}>
        <path d="M8 8h32a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H23l-9 8v-8H8a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" />
        <path d="M19 17.5a5 5 0 1 1 7.2 4.5c-1.3.7-2.2 1.6-2.2 3.2M24 29v.5" />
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
