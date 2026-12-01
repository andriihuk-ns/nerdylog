import path from "node:path";
import type { StorybookConfig } from "@storybook/nextjs-vite";
import tailwindcss from "@tailwindcss/vite";

/**
 * Server-action modules are mocked: they import `server-only`, auth and the database, none of
 * which exist in a browser story. Only the modules that render real organisms are listed.
 */
const MOCKED_SERVER_ACTIONS = [
  "@/app/(dashboard)/sign-out-action",
  "@/app/(dashboard)/locale-action",
  "@/app/(dashboard)/admin/office-actions",
];

/**
 * Storybook for the Tempo design system (docs/05). Stories live next to the primitives they
 * document, so a component and its stories move together.
 *
 * Tailwind v4 is compiled through its Vite plugin, using the same `src/app/globals.css` entry
 * point as the app (tokens → semantic vars → components).
 */
const config: StorybookConfig = {
  stories: ["../src/components/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-docs", "@storybook/addon-themes"],
  framework: {
    name: "@storybook/nextjs-vite",
    options: {},
  },
  staticDirs: ["../public"],
  viteFinal: async (viteConfig) => {
    viteConfig.plugins = [
      {
        name: "mock-next-server-actions",
        enforce: "pre",
        resolveId(source) {
          return MOCKED_SERVER_ACTIONS.includes(source)
            ? path.resolve(process.cwd(), ".storybook/mocks/server-actions.ts")
            : null;
        },
      },
      ...(viteConfig.plugins ?? []),
      tailwindcss(),
    ];
    return viteConfig;
  },
};

export default config;
