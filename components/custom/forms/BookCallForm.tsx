/**
 * BookCallForm — "Book Your Call" modal form
 * Dark card UI: bg #1a1a1a, inputs on #242424, brand-green submit button.
 * Built with react-hook-form.
 */
"use client";

import { useForm } from "react-hook-form";
import { useToast } from "@/components/custom/Toast";

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  message: string;
};

// ─── Shared input style ───────────────────────────────────────────────────────

const INPUT_BASE =
  "w-full rounded-lg px-4 py-3 text-sm font-medium outline-none transition-all duration-200 placeholder:text-[#666] bg-[#242424] text-white border border-[#4d4d4d] focus:border-[#59DD96] focus:ring-1 focus:ring-[#59DD96]/30";

const LABEL_BASE =
  "block text-xs font-semibold uppercase tracking-widest mb-1.5 text-[#999]";

// ─── Component ────────────────────────────────────────────────────────────────

export default function BookCallForm({ onSuccess }: { onSuccess?: () => void }) {
  const { showToast } = useToast();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    try {
      const res = await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const { error } = await res.json().catch(() => ({ error: "Unknown error." }));
        setError("root", { message: error ?? "Submission failed. Please try again." });
        showToast({
          type: "error",
          title: "Submission failed",
          message: error ?? "Something went wrong. Please try again.",
        });
        return;
      }

      // Close modal first, then show toast
      onSuccess?.();
      showToast({
        type: "success",
        title: "Request sent! 🎉",
        message: "Thanks for reaching out. Our team will contact you within 1 business day.",
        duration: 6000,
      });
    } catch {
      setError("root", { message: "Could not connect. Check your internet and try again." });
      showToast({
        type: "error",
        title: "Connection failed",
        message: "Check your internet connection and try again.",
      });
    }
  };

  if (isSubmitSuccessful) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <span className="text-5xl">🎉</span>
        <p
          className="text-xl font-bold m-0"
          style={{ fontFamily: "univers-next-pro-condensed, sans-serif", color: "#fff" }}
        >
          We&apos;ll be in touch soon!
        </p>
        <p className="text-sm m-0" style={{ color: "#999" }}>
          Thanks for reaching out. Our team will contact you within 1 business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>

      {/* Row: First + Last name */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={LABEL_BASE}>First Name</label>
          <input
            {...register("firstName", { required: "Required" })}
            placeholder="Jane"
            className={INPUT_BASE}
          />
          {errors.firstName && <p className="mt-1 text-xs text-red-400">{errors.firstName.message}</p>}
        </div>
        <div>
          <label className={LABEL_BASE}>Last Name</label>
          <input
            {...register("lastName", { required: "Required" })}
            placeholder="Smith"
            className={INPUT_BASE}
          />
          {errors.lastName && <p className="mt-1 text-xs text-red-400">{errors.lastName.message}</p>}
        </div>
      </div>

      {/* Email */}
      <div>
        <label className={LABEL_BASE}>Work Email</label>
        <input
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email address" },
          })}
          placeholder="jane@company.com"
          className={INPUT_BASE}
        />
        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
      </div>

      {/* Company */}
      <div>
        <label className={LABEL_BASE}>Company / Brand</label>
        <input
          {...register("company", { required: "Required" })}
          placeholder="Acme Inc."
          className={INPUT_BASE}
        />
        {errors.company && <p className="mt-1 text-xs text-red-400">{errors.company.message}</p>}
      </div>

      {/* Message */}
      <div>
        <label className={LABEL_BASE}>Tell us about your brand</label>
        <textarea
          {...register("message")}
          placeholder="What are you selling? What's your monthly ad spend?"
          rows={3}
          className={`${INPUT_BASE} resize-none`}
        />
      </div>

      {/* Server error */}
      {errors.root && (
        <p className="text-center text-sm text-red-400 bg-red-400/10 rounded-lg py-2.5 px-4 m-0">
          {errors.root.message}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 rounded-lg py-4 text-base font-bold leading-none transition-opacity disabled:opacity-60 cursor-pointer hover:opacity-85 mt-1"
        style={{
          backgroundColor: "var(--brand--base)",
          color: "#0D0D0E",
          fontFamily: "univers-next-pro-condensed, sans-serif",
          fontSize: "1.05rem",
          border: "none",
          letterSpacing: "0.01em",
        }}
      >
        {isSubmitting ? "Sending…" : "Book Your Call →"}
      </button>

      <p className="text-center text-xs m-0" style={{ color: "#666", fontFamily: "Inter, sans-serif" }}>
        No spam. We&apos;ll reach out within 1 business day.
      </p>
    </form>
  );
}
