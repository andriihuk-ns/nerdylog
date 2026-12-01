"use client";

import { createPortal } from "react-dom";
import { Toast } from "@/components/ui/toast";
import type { ToastState } from "@/hooks/use-toast";

/**
 * Portal-rendered non-interactive notice stacked above modal dialogs.
 * Delegates rendering to the unified Design System Toast (`aboveModal`).
 */
export function BottomNotice({ notice }: { notice: ToastState | null }) {
  if (!notice || typeof document === "undefined") return null;
  return createPortal(<Toast toast={notice} aboveModal />, document.body);
}
