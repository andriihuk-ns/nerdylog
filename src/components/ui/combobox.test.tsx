// @vitest-environment jsdom
import { useState } from "react";
import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "@/test/dom";
import { expectNoA11yViolations } from "@/test/a11y";
import { Combobox, type ComboboxOption } from "./combobox";

const OPTIONS: ComboboxOption[] = [
  { value: "c1", label: "#eng-standup" },
  { value: "c2", label: "#design-system", disabled: true, disabledReason: "In use" },
  { value: "c3", label: "#product-ops" },
];

function ComboboxHarness() {
  const [value, setValue] = useState<string | null>("c1");
  return (
    <Combobox
      aria-label="Slack channel"
      value={value}
      options={OPTIONS}
      onChange={setValue}
      placeholder="Select channel"
      searchPlaceholder="Filter channels"
      emptyLabel="No matching channels"
      clearLabel="None"
      allowClear
    />
  );
}

describe("Combobox", () => {
  it("supports keyboard navigation skipping disabled options and filtering", async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<ComboboxHarness />);

    const trigger = screen.getByRole("combobox", { name: "Slack channel" });
    expect(trigger).toHaveTextContent("#eng-standup");
    await expectNoA11yViolations(container);

    await user.click(trigger);
    const search = screen.getByRole("textbox", { name: "Filter channels" });
    expect(search).toHaveFocus();

    // ArrowDown from #eng-standup skips disabled #design-system and picks #product-ops
    await user.keyboard("{ArrowDown}{Enter}");
    expect(trigger).toHaveTextContent("#product-ops");

    // Reopen and filter to empty state
    await user.click(trigger);
    await user.type(screen.getByRole("textbox", { name: "Filter channels" }), "zzzz");
    expect(screen.getByText("No matching channels")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
