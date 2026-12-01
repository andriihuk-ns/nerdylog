import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { OfficeView } from "@/contracts";
import { Button } from "@/components/ui/button";
import { OfficeDialog } from "./office-dialog";

interface OfficeDialogDemoProps {
  office?: OfficeView;
  triggerLabel: string;
}

/** Trigger-owned modal: the state owner closes it on save or cancel, like OfficesPanel does. */
function OfficeDialogDemo({ office, triggerLabel }: OfficeDialogDemoProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex justify-center">
      <Button onClick={() => setOpen(true)}>{triggerLabel}</Button>
      <OfficeDialog open={open} office={office} onClose={() => setOpen(false)} onDone={() => setOpen(false)} />
    </div>
  );
}

const meta = {
  title: "Admin/OfficeDialog",
  component: OfficeDialogDemo,
  args: { triggerLabel: "New office" },
  parameters: {
    docs: {
      description: {
        component: "The real create/edit office modal: code, name and a searchable IANA time zone.",
      },
    },
  },
} satisfies Meta<typeof OfficeDialogDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Create: Story = {};

export const Edit: Story = {
  args: {
    triggerLabel: "Edit office",
    office: { id: "office-ua", code: "UA", name: "Kyiv", timezone: "Europe/Kyiv", memberCount: 12 },
  },
};
