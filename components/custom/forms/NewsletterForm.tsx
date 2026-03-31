/**
 * NewsletterForm — CTA section variant
 * Large underline-style input + brand-green submit button
 * Matches the original HubSpot CTA form design.
 */
"use client";

import { useForm } from "react-hook-form";
import { LibraryBig, ArrowRight } from "lucide-react";

type FormValues = { email: string };

export default function NewsletterForm() {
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
        body: JSON.stringify({ email: data.email, source: "cta" }),
      });

      if (!res.ok) {
        const { error } = await res.json().catch(() => ({ error: "Lỗi không xác định." }));
        setError("email", { message: error ?? "Đăng ký thất bại. Thử lại sau." });
        return;
      }

      reset();
    } catch {
      setError("email", { message: "Không thể kết nối. Kiểm tra internet và thử lại." });
    }
  };

  if (isSubmitSuccessful) {
    return (
      <p
        className="flex items-center gap-2 text-base font-medium"
        style={{ color: "var(--brand--base)", fontFamily: "Baloo 2, sans-serif" }}
      >
        <span className="text-xl">✓</span> You&apos;re subscribed! Check your inbox.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 w-full text-left"
      noValidate
    >
      {/* Input row */}
      <div className="relative w-full" style={{ borderBottom: "1px solid #999" }}>
        <input
          type="email"
          placeholder="Enter Your Email"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email address" },
          })}
          className="w-full bg-transparent outline-none pr-36 placeholder:text-2xl"
          style={{
            border: "none",
            color: "#fff",
            fontFamily: "Baloo 2, sans-serif",
            fontSize: "1.5rem",
            fontWeight: 500,
            lineHeight: "100%",
            height: "48px",
            paddingBottom: "8px",
          }}
        />

        {/* Submit button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className=" absolute right-0 top-[45%] -translate-y-1/2 flex items-center gap-2 rounded-md font-bold leading-none transition-opacity disabled:opacity-60 cursor-pointer hover:opacity-85"
          style={{
            backgroundColor: "var(--brand--base)",
            color: "#0D0D0E",
            // fontFamily: "Baloo 2, sans-serif",
            border: "none",
            whiteSpace: "nowrap",
            fontSize:"12px",
            lineHeight:"100%",
            padding:"10px 14px",
            fontWeight: 700,
          }}
        >
          {isSubmitting ? "Sending…" : (
            "Submit"
          )}
        </button>
      </div>

      {/* Error */}
      {errors.email && (
        <p className="text-xs m-0" style={{ color: "#f87171", fontFamily: "Inter, sans-serif" }}>
          {errors.email.message}
        </p>
      )}

      {/* Privacy note */}
      <p
        className="flex items-center gap-1 m-0"
        style={{ fontFamily: "Inter, sans-serif", fontSize: "0.875rem", color: "#999" }}
      >
        <LibraryBig size={12} /> By signing up, you agree to our Privacy Policy
      </p>
    </form>
  );
}
