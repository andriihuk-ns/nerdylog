// @vitest-environment jsdom
import { createRef, useState } from "react";
import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "@/test/dom";
import { expectNoA11yViolations } from "@/test/a11y";
import { FormField } from "./form-field";
import { Input } from "./input";
import { SearchInput } from "./search-input";
import { Textarea } from "./textarea";

function ControlledSearch() {
  const [q, setQ] = useState("Andrii");
  return <SearchInput label="Search people" value={q} onChange={setQ} />;
}

describe("Inputs & FormField", () => {
  it("wires label, helper, error, and ref through FormField and Input", async () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = renderWithProviders(
      <div className="flex flex-col gap-4">
        <FormField label="Project name" required helper="Shown in Slack" error="Name is required">
          {(props) => <Input ref={ref} {...props} placeholder="Project" />}
        </FormField>
        <FormField label="Notes">
          {(props) => <Textarea {...props} readOnly value="Readonly note" />}
        </FormField>
      </div>,
    );

    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    const input = screen.getByLabelText(/Project name/);
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-required", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Name is required");
    expect(screen.getByLabelText("Notes")).toHaveAttribute("readonly");
    await expectNoA11yViolations(container);
  });

  it("clears SearchInput via Escape and clear button", async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<ControlledSearch />);

    const input = screen.getByRole("searchbox", { name: "Search people" });
    expect(input).toHaveValue("Andrii");
    await user.click(screen.getByRole("button", { name: "Clear search" }));
    expect(input).toHaveValue("");

    await user.type(input, "Sviatoslav");
    expect(input).toHaveValue("Sviatoslav");
    await user.keyboard("{Escape}");
    expect(input).toHaveValue("");
    await expectNoA11yViolations(container);
  });
});
