import axe from "axe-core";
import { expect } from "vitest";

/**
 * Runs axe-core WCAG 2.0/2.1/2.2 A & AA accessibility checks on a rendered DOM container.
 * Disables `color-contrast` in jsdom because jsdom lacks layout/canvas paint metrics.
 */
export async function expectNoA11yViolations(container: HTMLElement): Promise<void> {
  const results = await axe.run(container, {
    runOnly: {
      type: "tag",
      values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
    },
    rules: {
      "color-contrast": { enabled: false },
    },
  });

  if (results.violations.length > 0) {
    const summary = results.violations
      .map((v) => `${v.id} (${v.impact ?? "unknown"}): ${v.help} — ${v.nodes.map((n) => n.html).join(" | ")}`)
      .join("\n");
    expect(results.violations, `Accessibility violations found:\n${summary}`).toEqual([]);
  }
}
