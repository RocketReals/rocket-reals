/**
 * FooterNewsletterForm — Footer column variant
 * Compact underline-style input, matches footer dark-on-brand-green section.
 */
"use client";

import { useForm } from "react-hook-form";

type FormValues = { email: string };

export default function FooterNewsletterForm() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email, source: "footer" }),
      });

      if (!res.ok) {
        const { error } = await res.json().catch(() => ({ error: "Lỗi." }));
        setError("email", { message: error ?? "Thử lại sau." });
        return;
      }

      reset();
    } catch {
      setError("email", { message: "Không thể kết nối." });
    }
  };

  if (isSubmitSuccessful) {
    return (
      <p
        className="text-sm font-medium m-0"
        style={{ color: "var(--ink--light)", fontFamily: "univers-next-pro, sans-serif" }}
      >
        ✓ You&apos;re subscribed!
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-2 w-full">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="relative w-full"
        noValidate
      >
        {/* Underline input */}
        <input
          type="email"
          placeholder="Your email"
          {...register("email", {
            required: "Required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
          })}
          className="w-full bg-transparent outline-none pr-24 pb-2"
          style={{
            border: "none",
            borderBottom: "1px solid var(--ink--light)",
            color: "var(--ink--light)",
            fontFamily: "univers-next-pro, sans-serif",
            fontSize: "0.9375rem",
            fontWeight: 500,
            lineHeight: "100%",
            height: "32px",
          }}
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="absolute right-0 bottom-1 flex items-center rounded px-3 py-1.5 text-xs font-bold leading-none transition-opacity disabled:opacity-60 cursor-pointer hover:opacity-85"
          style={{
            backgroundColor: "var(--ink--light)",
            color: "var(--brand--base)",
            fontFamily: "univers-next-pro, sans-serif",
            border: "none",
            whiteSpace: "nowrap",
          }}
        >
          {isSubmitting ? "…" : "Subscribe"}
        </button>
      </form>

      {/* Error */}
      {errors.email && (
        <p className="text-xs m-0" style={{ color: "#f87171", fontFamily: "Inter, sans-serif" }}>
          {errors.email.message}
        </p>
      )}

      {/* Privacy */}
      <p
        className="text-xs m-0 leading-snug"
        style={{ color: "var(--ink--lightest)", fontFamily: "Inter, sans-serif" }}
      >
        By signing up, you agree to our Privacy Policy
      </p>
    </div>
  );
}
