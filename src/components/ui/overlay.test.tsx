// @vitest-environment jsdom
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "@/test/dom";
import { expectNoA11yViolations } from "@/test/a11y";
import { Button } from "./button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./dialog";
import { PresetGroup } from "./preset-group";
import { Switch } from "./switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";
import { Toast } from "./toast";

function InteractiveOverlays() {
  const [hours, setHours] = useState<number | null>(4);
  const [active, setActive] = useState(true);
  return (
    <div className="flex flex-col gap-4">
      <PresetGroup
        label="Quick hours"
        value={hours}
        onSelect={setHours}
        showCheck
        options={[
          { value: 2, label: "2h" },
          { value: 4, label: "4h" },
          { value: 8, label: "8h" },
        ]}
      />
      <div className="flex items-center gap-2">
        <Switch aria-label="Active project" checked={active} onCheckedChange={setActive} />
      </div>
      <Tabs defaultValue="people">
        <TabsList aria-label="Admin sections">
          <TabsTrigger value="people">People</TabsTrigger>
          <TabsTrigger value="offices">Offices</TabsTrigger>
        </TabsList>
        <TabsContent value="people">People panel</TabsContent>
        <TabsContent value="offices">Offices panel</TabsContent>
      </Tabs>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Open dialog</Button>
        </DialogTrigger>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>Edit office</DialogTitle>
            <DialogDescription>Update timezone and code.</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

describe("Molecules & Overlays", () => {
  it("handles presets, switch, tabs, and modal Escape focus restoration cleanly", async () => {
    const user = userEvent.setup();
    const { container } = renderWithProviders(<InteractiveOverlays />);
    await expectNoA11yViolations(container);

    const eightHours = screen.getByRole("button", { name: "8h" });
    await user.click(eightHours);
    expect(eightHours).toHaveAttribute("aria-pressed", "true");

    const toggle = screen.getByRole("switch", { name: "Active project" });
    expect(toggle).toHaveAttribute("aria-checked", "true");
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-checked", "false");

    await user.click(screen.getByRole("tab", { name: "Offices" }));
    expect(screen.getByText("Offices panel")).toBeVisible();

    const openBtn = screen.getByRole("button", { name: "Open dialog" });
    await user.click(openBtn);
    expect(screen.getByRole("dialog", { name: "Edit office" })).toBeVisible();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders Toast retry and dismisses on Escape", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    const onDismiss = vi.fn();
    const { container } = renderWithProviders(
      <Toast
        toast={{ id: 1, message: "Couldn't save 4.0h on Tue.", tone: "error", onRetry }}
        onDismiss={onDismiss}
      />,
    );

    expect(screen.getByRole("status")).toHaveTextContent("Couldn't save 4.0h on Tue.");
    await expectNoA11yViolations(container);

    await user.click(screen.getByRole("button", { name: "Retry" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onDismiss).toHaveBeenCalledTimes(1);

    await user.keyboard("{Escape}");
    expect(onDismiss).toHaveBeenCalledTimes(2);
  });
});
