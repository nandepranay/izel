"use client";

import { X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function ToastBanner() {
  const { toast, dismissToast } = useStore();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-4 bg-obsidian text-ivory px-5 py-3.5 shadow-xl border border-beige-warm/20 animate-fade-in-up max-w-sm"
    >
      <span className="h-2 w-2 rounded-full bg-beige-warm shrink-0" />
      <p className="text-xs tracking-wide leading-relaxed">{toast.message}</p>
      {toast.actionLabel && toast.onAction && (
        <button
          onClick={() => {
            toast.onAction?.();
            dismissToast();
          }}
          className="text-[11px] uppercase tracking-luxury text-beige-warm hover:text-ivory underline underline-offset-4 shrink-0 transition-colors"
        >
          {toast.actionLabel}
        </button>
      )}
      <button
        onClick={dismissToast}
        aria-label="Close notification"
        className="text-ivory/60 hover:text-ivory transition-colors"
      >
        <X className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
