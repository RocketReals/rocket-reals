"use client";
import { useLeadForm } from "@/components/custom/forms/LeadFormModal";

export default function BlogCTAButton() {
  const { open } = useLeadForm();
  return (
    <button
      onClick={open}
      data-gtm="booking-cta"
      className="inline-flex items-center gap-2 rounded-lg px-7 py-4 font-bold text-base leading-none transition-opacity hover:opacity-85 cursor-pointer border-none"
      style={{
        backgroundColor: "var(--brand--base)",
        color: "#0D0D0E",
        fontFamily: "univers-next-pro, sans-serif",
        whiteSpace: "nowrap",
      }}
    >
      Book Your Call
    </button>
  );
}
