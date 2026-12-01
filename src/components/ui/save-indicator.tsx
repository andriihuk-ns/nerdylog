"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import type { FieldSave } from "@/hooks/save-state";
import { cn } from "@/lib/utils";

/** Per-field live-region feedback: saving, saved (fades cleanly), or inline error. */
export function SaveIndicator({ state, className }: { state: FieldSave; className?: string }) {
  const t = useTranslations("common");
  const visible = state.status !== "idle";
  return (
    <span
      role="status"
      aria-live="polite"
      className={cn(
        "inline-flex min-h-4 items-center gap-1 text-xs transition-opacity duration-[var(--duration-slow)] motion-reduce:transition-none",
        visible ? "opacity-100" : "opacity-0",
        state.status === "error" ? "text-destructive" : state.status === "saving" ? "text-muted-foreground" : "text-work",
        className,
      )}
    >
      {state.status === "saving" ? (
        t("saving")
      ) : state.status === "saved" ? (
        <>
          <Check className="size-3.5" aria-hidden />
          {t("saved")}
        </>
      ) : state.status === "error" ? (
        state.message
      ) : null}
    </span>
  );
}
