"use client";

import { useLeadForm } from "@/components/custom/forms/LeadFormModal";

const PRIMARY_FONT = "univers-next-pro-condensed, sans-serif";

export default function ArticleCTAButton({ label = "Book Your Call" }: { label?: string }) {
  const { open } = useLeadForm();
  return (
    <button
      onClick={open}
      className="inline-flex items-center gap-2 px-7 py-4 rounded-[10px] font-bold uppercase tracking-wide transition-opacity hover:opacity-85 cursor-pointer border-none shrink-0"
      style={{
        fontFamily: PRIMARY_FONT,
        fontSize: "1rem",
        fontWeight: 900,
        backgroundColor: "var(--brand--base)",
        color: "#0D0D0E",
        letterSpacing: "0.02em",
      }}
    >
      {label}
      <i className="ph ph-calendar-blank text-base" />
    </button>
  );
}
