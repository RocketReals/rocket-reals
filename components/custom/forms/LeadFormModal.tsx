/**
 * LeadFormModal — "Book Your Call" popup modal
 *
 * Portal  : 244114429
 * Form ID : 61f39cd8-8e70-46a4-a14f-c97880afdcba  (iframe embed)
 * Region  : na2
 *
 * Open it via: useLeadForm().open()
 * Or include <LeadFormTrigger> anywhere as a wrapper.
 */
"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import BookCallForm from "./BookCallForm";

// ─── HubSpot form config ──────────────────────────────────────────────────────

const FORM_ID = "61f39cd8-8e70-46a4-a14f-c97880afdcba";
const PORTAL_ID = "244114429";
const REGION = "na2";

// ─── Context ──────────────────────────────────────────────────────────────────

type LeadFormCtx = { open: () => void; close: () => void };
const LeadFormContext = createContext<LeadFormCtx>({ open: () => {}, close: () => {} });

export function useLeadForm() {
  return useContext(LeadFormContext);
}

// ─── Provider + Modal ─────────────────────────────────────────────────────────

export function LeadFormProvider({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [shown, setShown] = useState(false);   // controls CSS transition
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const openModal = useCallback(() => {
    setVisible(true);
    // short delay so the browser can paint before adding .shown class
    timerRef.current = setTimeout(() => setShown(true), 10);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = useCallback(() => {
    setShown(false);
    timerRef.current = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 300);
  }, []);

  // Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape" && visible) closeModal();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [visible, closeModal]);

  // Cleanup timer on unmount
  useEffect(() => () => clearTimeout(timerRef.current), []);

  return (
    <LeadFormContext.Provider value={{ open: openModal, close: closeModal }}>
      {children}

      {/* ── Modal overlay ──────────────────────────────────────────────── */}
      {visible && (
        <div
          className="fixed inset-0 z-9999 flex items-center justify-center"
          style={{
            opacity: shown ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        >
          {/* Backdrop */}
          <div
            id="lead-form-bg"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={closeModal}
          />

          {/* Dialog */}
          <div
            className="relative z-10 w-full max-w-xl mx-4 rounded-2xl overflow-y-auto max-h-[90vh]"
            style={{ backgroundColor: "#1a1a1a" }}
          >
            {/* Close button */}
            <button
              id="lead-form-close"
              onClick={closeModal}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 flex items-center justify-center rounded-full w-9 h-9 cursor-pointer transition-colors hover:bg-white/10"
              style={{ background: "none", border: "1px solid #4d4d4d", color: "#fff" }}
            >
              <X size={18} />
            </button>

            {/* Book Call Form */}
            <div className="p-6 pt-8">
              {/* Modal heading */}
              <div className="mb-6">
                <p
                  className="text-2xl font-black uppercase m-0 leading-none"
                  style={{ fontFamily: "univers-next-pro-condensed, sans-serif", color: "#fff", letterSpacing: "-0.01em" }}
                >
                  Book Your Call
                </p>
                <p className="text-sm mt-1 m-0" style={{ color: "#999", fontFamily: "Inter, sans-serif" }}>
                  Tell us a bit about yourself and we&apos;ll be in touch.
                </p>
              </div>
              <BookCallForm onSuccess={closeModal} />
            </div>
          </div>
        </div>
      )}
    </LeadFormContext.Provider>
  );
}

/**
 * LeadFormTrigger — wrap any element to open the modal on click.
 *
 * <LeadFormTrigger>
 *   <button>Book Your Call</button>
 * </LeadFormTrigger>
 */
export function LeadFormTrigger({ children }: { children: React.ReactNode }) {
  const { open } = useLeadForm();
  return (
    <span onClick={(e) => { e.preventDefault(); open(); }} style={{ cursor: "pointer" }}>
      {children}
    </span>
  );
}
