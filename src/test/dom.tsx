import "@testing-library/jest-dom/vitest";
import { render, type RenderOptions } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactElement, ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import en from "../../messages/en.json";

function Providers({ children }: { children: ReactNode }) {
  return (
    <NextIntlClientProvider locale="en" messages={en} timeZone="Europe/Kyiv">
      <TooltipProvider delayDuration={0}>{children}</TooltipProvider>
    </NextIntlClientProvider>
  );
}

/** Renders a component wrapped in NextIntlClientProvider (English) and TooltipProvider. */
export function renderWithProviders(ui: ReactElement, options?: Omit<RenderOptions, "wrapper">) {
  return render(ui, { wrapper: Providers, ...options });
}
