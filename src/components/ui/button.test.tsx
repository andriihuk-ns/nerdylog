// @vitest-environment jsdom
import { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "@/test/dom";
import { expectNoA11yViolations } from "@/test/a11y";
import { Button } from "./button";

describe("Button", () => {
  it("forwards ref and renders all variants and sizes", async () => {
    const ref = createRef<HTMLButtonElement>();
    const { container } = renderWithProviders(
      <div className="flex gap-2">
        <Button ref={ref} variant="default" size="md">
          Primary
        </Button>
        <Button variant="secondary" size="sm">
          Secondary
        </Button>
        <Button variant="outline" size="lg">
          Outline
        </Button>
        <Button variant="ghost" size="xs">
          Ghost
        </Button>
        <Button variant="destructive" size="xl">
          Delete
        </Button>
        <Button variant="link">Link</Button>
        <Button variant="ghost" size="icon-md" aria-label="Settings">
          <span aria-hidden>*</span>
        </Button>
      </div>,
    );

    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(screen.getByRole("button", { name: "Primary" })).toHaveAttribute("data-variant", "default");
    expect(screen.getByRole("button", { name: "Delete" })).toHaveAttribute("data-size", "xl");
    await expectNoA11yViolations(container);
  });

  it("blocks clicks and exposes aria-busy when loading or disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    renderWithProviders(
      <div>
        <Button loading onClick={onClick}>
          Saving
        </Button>
        <Button disabled onClick={onClick}>
          Disabled
        </Button>
      </div>,
    );

    const saving = screen.getByRole("button", { name: "Saving" });
    const disabled = screen.getByRole("button", { name: "Disabled" });
    expect(saving).toBeDisabled();
    expect(saving).toHaveAttribute("aria-busy", "true");
    await user.click(saving);
    await user.click(disabled);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("supports keyboard activation via Enter and Space", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    renderWithProviders(<Button onClick={onClick}>Save</Button>);

    const btn = screen.getByRole("button", { name: "Save" });
    btn.focus();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });
});
