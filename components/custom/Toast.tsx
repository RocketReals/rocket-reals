"use client";

/**
 * Toast — Notification nhỏ góc dưới phải màn hình.
 * Dùng qua hook useToast():
 *
 *   const { showToast } = useToast();
 *   showToast({ type: "success", title: "Đã gửi!", message: "..." });
 *   showToast({ type: "error",   title: "Thất bại", message: "..." });
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { X } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

export type ToastType = "success" | "error";

export type ToastOptions = {
  type: ToastType;
  title: string;
  message?: string;
  duration?: number; // ms, default 5000
};

type ToastItem = ToastOptions & {
  id: number;
  visible: boolean; // controls CSS transition
};

type ToastCtx = { showToast: (opts: ToastOptions) => void };

// ─── Context ──────────────────────────────────────────────────────────────────

const ToastContext = createContext<ToastCtx>({ showToast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counterRef = useRef(0);

  const removeToast = useCallback((id: number) => {
    // 1. Fade out
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, visible: false } : t))
    );
    // 2. Remove from DOM after transition
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 350);
  }, []);

  const showToast = useCallback(
    (opts: ToastOptions) => {
      const id = ++counterRef.current;
      const duration = opts.duration ?? 5000;

      // Thêm vào list (invisible trước)
      setToasts((prev) => [...prev, { ...opts, id, visible: false }]);

      // Trigger fade-in sau 1 frame
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setToasts((prev) =>
            prev.map((t) => (t.id === id ? { ...t, visible: true } : t))
          );
        });
      });

      // Auto dismiss
      setTimeout(() => removeToast(id), duration);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </ToastContext.Provider>
  );
}

// ─── Container ────────────────────────────────────────────────────────────────

function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-99999 flex flex-col gap-3 pointer-events-none"
      aria-live="polite"
      aria-label="Notifications"
    >
      {toasts.map((toast) => (
        <ToastCard key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

// ─── Card ─────────────────────────────────────────────────────────────────────

function ToastCard({
  toast,
  onDismiss,
}: {
  toast: ToastItem;
  onDismiss: (id: number) => void;
}) {
  const isSuccess = toast.type === "success";

  // Progress bar timer
  const [progress, setProgress] = useState(100);
  const duration = toast.duration ?? 5000;
  const intervalRef = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => {
    if (!toast.visible) return;
    const step = 100 / (duration / 50); // decrement every 50ms
    intervalRef.current = setInterval(() => {
      setProgress((p) => Math.max(0, p - step));
    }, 50);
    return () => clearInterval(intervalRef.current);
  }, [toast.visible, duration]);

  return (
    <div
      role="alert"
      className="pointer-events-auto w-[320px] rounded-xl overflow-hidden shadow-2xl"
      style={{
        backgroundColor: "#1a1a1a",
        border: `1px solid ${isSuccess ? "#59DD9640" : "#ef444440"}`,
        transform: toast.visible ? "translateX(0)" : "translateX(calc(100% + 24px))",
        opacity: toast.visible ? 1 : 0,
        transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1), opacity 0.3s ease",
      }}
    >
      {/* Body */}
      <div className="flex items-start gap-3 px-4 pt-4 pb-3">
        {/* Icon */}
        <div
          className="shrink-0 mt-0.5 w-8 h-8 rounded-full flex items-center justify-center text-base"
          style={{
            backgroundColor: isSuccess ? "#59DD9620" : "#ef444420",
          }}
        >
          {isSuccess ? (
            <span style={{ color: "#59DD96" }}>✓</span>
          ) : (
            <span style={{ color: "#ef4444" }}>✕</span>
          )}
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p
            className="m-0 font-bold text-sm leading-tight"
            style={{
              color: "#fff",
              fontFamily: "univers-next-pro-condensed, sans-serif",
              fontSize: "0.95rem",
              letterSpacing: "0.01em",
            }}
          >
            {toast.title}
          </p>
          {toast.message && (
            <p
              className="m-0 mt-0.5 text-xs leading-relaxed"
              style={{ color: "#999", fontFamily: "Inter, sans-serif" }}
            >
              {toast.message}
            </p>
          )}
        </div>

        {/* Close button */}
        <button
          onClick={() => onDismiss(toast.id)}
          aria-label="Đóng thông báo"
          className="shrink-0 flex items-center justify-center w-6 h-6 rounded-full transition-colors hover:bg-white/10 cursor-pointer"
          style={{ background: "none", border: "none", color: "#666" }}
        >
          <X size={13} />
        </button>
      </div>

      {/* Progress bar */}
      <div className="h-0.75 w-full" style={{ backgroundColor: "#242424" }}>
        <div
          className="h-full"
          style={{
            width: `${progress}%`,
            backgroundColor: isSuccess ? "#59DD96" : "#ef4444",
            transition: "width 50ms linear",
          }}
        />
      </div>
    </div>
  );
}
