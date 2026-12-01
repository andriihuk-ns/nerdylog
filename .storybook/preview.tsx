import type { Preview } from "@storybook/nextjs-vite";
import { withThemeByClassName } from "@storybook/addon-themes";
import { NextIntlClientProvider } from "next-intl";
import en from "../messages/en.json";
import { TooltipProvider } from "../src/components/ui/tooltip";

import "../src/app/globals.css";

/**
 * Every Tempo primitive reads copy from next-intl, so stories get the English catalogue.
 * `withThemeByClassName` flips the `.dark` class used by the semantic tokens.
 */
const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      // The a11y addon reports violations in the UI; tests can opt into `a11y: { test: "error" }`.
      test: "todo",
    },
    backgrounds: { disable: true },
  },
  decorators: [
    (Story) => (
      <div className="bg-background p-6 text-foreground">
        <NextIntlClientProvider locale="en" messages={en} timeZone="Europe/Kyiv">
          <TooltipProvider delayDuration={0}>
            <Story />
          </TooltipProvider>
        </NextIntlClientProvider>
      </div>
    ),
    withThemeByClassName({
      themes: { light: "", dark: "dark" },
      defaultTheme: "light",
    }),
  ],
};

export default preview;
