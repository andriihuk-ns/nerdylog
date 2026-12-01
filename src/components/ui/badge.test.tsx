// @vitest-environment jsdom
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "@/test/dom";
import { expectNoA11yViolations } from "@/test/a11y";
import { Badge } from "./badge";
import { Heading, Numeric, Text } from "./typography";

describe("Badge & Typography", () => {
  it("renders Badge variants and passes axe checks", async () => {
    const ref = createRef<HTMLSpanElement>();
    const { container } = renderWithProviders(
      <div>
        <Badge ref={ref} variant="work" size="sm">
          Work
        </Badge>
        <Badge variant="warning" size="md">
          Warning
        </Badge>
        <Badge variant="pto" radius="full">
          Vacation
        </Badge>
        <Badge variant="holiday">Holiday</Badge>
        <Badge variant="mono" size="xs">
          DOG-1364
        </Badge>
      </div>,
    );

    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
    expect(screen.getByText("DOG-1364")).toHaveAttribute("data-variant", "mono");
    await expectNoA11yViolations(container);
  });

  it("renders Typography primitives with semantic headings and tabular numeric", async () => {
    const { container } = renderWithProviders(
      <section>
        <Heading level={1} variant="display">
          My time
        </Heading>
        <Text variant="callout" tone="muted">
          Standup plan
        </Text>
        <Numeric value={32.5} size="xl">
          32.5h
        </Numeric>
      </section>,
    );

    expect(screen.getByRole("heading", { level: 1, name: "My time" })).toBeInTheDocument();
    const numeric = screen.getByText("32.5h");
    expect(numeric.tagName).toBe("DATA");
    expect(numeric).toHaveClass("tabular");
    await expectNoA11yViolations(container);
  });
});
