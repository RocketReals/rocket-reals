"use client";

/**
 * InView — Scroll-triggered animation wrapper.
 *
 * Dùng IntersectionObserver để thêm class khi element vào viewport.
 * Không cần thư viện nào ngoài Tailwind CSS.
 *
 * Usage:
 *   <InView>
 *     <h2>Fades + slides up when scrolled into view</h2>
 *   </InView>
 *
 *   <InView animation="fade-left" delay="delay-200">
 *     <p>Slides in from the left</p>
 *   </InView>
 *
 * Animations: "fade-up" | "fade-down" | "fade-left" | "fade-right" | "fade" | "zoom"
 * Delays: "delay-0" | "delay-100" | "delay-200" | "delay-300" | "delay-400" | "delay-500" | "delay-700"
 */

import { useEffect, useRef, useState } from "react";
import type { ElementType, ReactNode, Ref } from "react";

type Animation = "fade-up" | "fade-down" | "fade-left" | "fade-right" | "fade" | "zoom";
type Delay = "delay-0" | "delay-100" | "delay-200" | "delay-300" | "delay-400" | "delay-500" | "delay-700";

type InViewProps = {
  children: ReactNode;
  animation?: Animation;
  delay?: Delay;
  duration?: "duration-500" | "duration-700" | "duration-1000";
  threshold?: number;   // 0–1, default 0.15
  once?: boolean;       // default true — animate once only
  className?: string;   // extra classes on the wrapper div
  as?: ElementType;
};

// ─── Initial (hidden) states ──────────────────────────────────────────────────

const INITIAL: Record<Animation, string> = {
  "fade-up":    "opacity-0 translate-y-10",
  "fade-down":  "opacity-0 -translate-y-10",
  "fade-left":  "opacity-0 translate-x-10",
  "fade-right": "opacity-0 -translate-x-10",
  "fade":       "opacity-0",
  "zoom":       "opacity-0 scale-95",
};

// ─── Visible (shown) state ────────────────────────────────────────────────────

const VISIBLE = "opacity-100 translate-y-0 translate-x-0 scale-100";

// ─── Component ────────────────────────────────────────────────────────────────

export default function InView({
  children,
  animation = "fade-up",
  delay = "delay-0",
  duration = "duration-700",
  threshold = 0.15,
  once = true,
  className = "",
  as: Tag = "div",
}: InViewProps) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once]);

  const initial = INITIAL[animation];
  const visible = inView ? VISIBLE : initial;

  return (
    <Tag
      ref={ref as Ref<HTMLDivElement>}
      className={[
        "transition-all ease-out will-change-transform",
        duration,
        delay,
        visible,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );
}
