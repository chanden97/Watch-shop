import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, Check, Info, X } from "lucide-react";
import { ToastContext } from "../context/ToastContext";

const AUTO_DISMISS_MS = 3000;
const EXIT_ANIMATION_MS = 220;

function ToastViewport({ toast, isLeaving, onDismiss }) {
  if (!toast) {
    return null;
  }

  const isError = toast.type === "error";
  const Icon = isError ? AlertCircle : toast.type === "info" ? Info : Check;

  return (
    <div className="pointer-events-none fixed inset-x-3 top-20 z-[100] flex justify-center sm:inset-x-5 sm:justify-end">
      <section
        role="status"
        aria-live={isError ? "assertive" : "polite"}
        aria-atomic="true"
        className={`pointer-events-auto w-full max-w-md rounded-2xl border border-[#d4af37]/[0.35] bg-[#38251b] p-4 text-[#fff8ed] shadow-[0_20px_60px_rgba(0,0,0,0.42)] transition-[opacity,transform] duration-200 sm:p-5 ${
          isLeaving
            ? "-translate-y-2 opacity-0"
            : "animate-[watchly-toast-in_280ms_ease-out_both] opacity-100"
        } ${isError ? "border-red-300/30" : ""}`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
              isError
                ? "bg-red-300/10 text-[#f0b5a7]"
                : "bg-[#d4af37]/15 text-[#e8c76a]"
            }`}
          >
            <Icon aria-hidden="true" size={19} strokeWidth={2.2} />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="pr-7 text-sm font-semibold leading-5 text-[#fff8ed]">
              {toast.title}
            </h2>
            <p className="mt-1 text-sm leading-5 text-[#c4b08e]">
              {toast.message}
            </p>

            {toast.product && (
              <div className="mt-3 flex min-w-0 items-center gap-3">
                {toast.product.image && (
                  <img
                    src={toast.product.image}
                    alt=""
                    className="h-12 w-12 shrink-0 rounded-lg border border-[#d4af37]/20 bg-[#463124] object-contain p-1"
                  />
                )}
                <p className="truncate text-sm font-medium text-[#e8c76a]">
                  {toast.product.name}
                </p>
              </div>
            )}

            {toast.actionTo && toast.actionLabel && (
              <Link
                to={toast.actionTo}
                onClick={onDismiss}
                className="mt-3 inline-flex min-h-9 items-center rounded-full border border-[#d4af37]/45 px-4 py-1.5 text-xs font-semibold text-[#e8c76a] transition-colors hover:bg-[#d4af37]/10 hover:text-[#fff8ed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c76a]"
              >
                {toast.actionLabel}
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="-mr-1 -mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#c4b08e] transition-colors hover:bg-[#463124] hover:text-[#fff8ed] focus-visible:outline-2 focus-visible:outline-[#e8c76a]"
          >
            <X aria-hidden="true" size={17} />
          </button>
        </div>
      </section>
    </div>
  );
}

export default function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const [isLeaving, setIsLeaving] = useState(false);
  const timers = useRef({ dismiss: null, remove: null });
  const nextId = useRef(0);

  const clearTimers = useCallback(() => {
    window.clearTimeout(timers.current.dismiss);
    window.clearTimeout(timers.current.remove);
  }, []);

  const dismissToast = useCallback(() => {
    window.clearTimeout(timers.current.dismiss);
    setIsLeaving(true);
    window.clearTimeout(timers.current.remove);
    timers.current.remove = window.setTimeout(() => {
      setToast(null);
    }, EXIT_ANIMATION_MS);
  }, []);

  const notify = useCallback(
    (notification) => {
      clearTimers();
      setIsLeaving(false);
      setToast({ ...notification, id: ++nextId.current });
      timers.current.dismiss = window.setTimeout(() => {
        setIsLeaving(true);
        timers.current.remove = window.setTimeout(() => {
          setToast(null);
        }, EXIT_ANIMATION_MS);
      }, AUTO_DISMISS_MS);
    },
    [clearTimers],
  );

  useEffect(() => clearTimers, [clearTimers]);

  return (
    <ToastContext.Provider value={{ notify }}>
      {children}
      <ToastViewport
        key={toast?.id}
        toast={toast}
        isLeaving={isLeaving}
        onDismiss={dismissToast}
      />
    </ToastContext.Provider>
  );
}
