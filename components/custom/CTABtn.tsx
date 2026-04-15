'use client';
import Link from "next/link";
import { useLeadForm } from "./forms/LeadFormModal";

interface CTABtnProps {
  buttonsRef: React.RefObject<HTMLDivElement | null>;
  fullWidth?: boolean;
  /** Nếu truyền href → render <Link> đến URL ngoài, không mở form */
  href?: string;
  label?: string;
}

const CTABtn: React.FC<CTABtnProps> = ({ buttonsRef, fullWidth, href = "https://calendly.com/rocket-streetmedia/30min", label = "Book Your Call" }) => {
  const { open } = useLeadForm();

  const btnClass = `hover:bg-(--brand--light) inline-flex items-center justify-center gap-2 bg-(--brand--base) rounded-lg py-5 px-8 no-underline transition-colors cursor-pointer${fullWidth ? " w-full" : ""}`;

  const content = (
    <span className="font-['Inter',sans-serif] text-lg whitespace-nowrap leading-[80%] text-(--black--dark) font-bold">
      {label}
    </span>
  );

  return (
    <div ref={buttonsRef} className={`flex flex-row gap-6${fullWidth ? " w-full" : ""}`}>
      {href ? (
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-gtm="booking-cta"
          className={btnClass}
        >
          {content}
        </Link>
      ) : (
        <button
          onClick={open}
          data-gtm="booking-cta"
          className={btnClass}
        >
          {content}
        </button>
      )}
    </div>
  );
};

export default CTABtn;
