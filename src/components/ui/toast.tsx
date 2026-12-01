"use client";

import { useEffect } from "react";
import { LoaderCircle, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { ToastState } from "@/hooks/use-toast";

export interface ToastProps {
  toast: ToastState | null;
  onDismiss?: () => void;
  /** Raises the toast above modal dialogs (used for inline modal notices). */
  aboveModal?: boolean;
}

/**
 * Minimal inline toast. Live region announces the message; Esc dismisses when dismissible;
 * Retry re-sends the failed action.
 */
export function Toast({ toast, onDismiss, aboveModal = false }: ToastProps) {
  const t = useTranslations("common");
  useEffect(() => {
    if (!toast || !onDismiss) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toast, onDismiss]);

  return (
    <div
      aria-live="polite"
      role="status"
      className={cn(
        "pointer-events-none fixed inset-x-0 flex justify-center px-4",
        aboveModal ? "bottom-24 z-[60]" : "bottom-6 z-50",
      )}
    >
      {toast ? (
        <div
          key={toast.id}
          className={cn(
            "pointer-events-auto flex max-w-md items-center gap-3 rounded-lg border bg-popover py-1 text-popover-foreground shadow-[var(--shadow-elevated)]",
            onDismiss ? "pr-1 pl-4" : "px-4 py-2.5 text-sm",
            "animate-in fade-in slide-in-from-bottom-2 duration-[var(--duration-base)]",
            toast.tone === "error" && "bg-card",
          )}
        >
          {toast.tone === "loading" ? (
            <LoaderCircle aria-hidden className="size-4 shrink-0 motion-safe:animate-spin motion-reduce:animate-none" />
          ) : null}
          <p className={cn(onDismiss && "py-2", toast.tone === "error" && "text-destructive")}>{toast.message}</p>
          {toast.onRetry && onDismiss ? (
            <Button
              variant="ghost"
              className="hit-target"
              onClick={() => {
                toast.onRetry?.();
                onDismiss();
              }}
            >
              {t("retry")}
            </Button>
          ) : null}
          {onDismiss ? (
            <Button variant="ghost" size="icon" className="hit-target" onClick={onDismiss} aria-label={t("dismiss")}>
              <X aria-hidden />
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
