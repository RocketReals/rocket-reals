'use client';
import { useLeadForm } from "./forms/LeadFormModal";

interface CTABtnProps {
  buttonsRef: React.RefObject<HTMLDivElement | null>;
  fullWidth?: boolean;
}

const CTABtn: React.FC<CTABtnProps> = ({ buttonsRef, fullWidth }) => {
  const { open } = useLeadForm();
  return (
    <div ref={buttonsRef} className={`flex flex-row gap-6${fullWidth ? " w-full" : ""}`}>
              <button
                onClick={open}
                data-gtm="booking-cta"
                className={`hover:bg-(--brand--light) inline-flex items-center justify-center gap-2 bg-(--brand--base)  rounded-lg py-5 px-8 no-underline transition-colors cursor-pointer${fullWidth ? " w-full" : ""}`}
              >
                <span 
                className="font-['Inter',sans-serif] text-lg whitespace-nowrap leading-[80%] text-(--black--dark) font-bold">
                  Book Your Call
                  </span>
              </button>
            </div>
  )
}

export default CTABtn