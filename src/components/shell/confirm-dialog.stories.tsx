import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ConfirmDialog, type ConfirmOptions } from "@/components/shell/confirm-dialog";
import { Button } from "@/components/ui/button";

interface ConfirmDemoProps extends ConfirmOptions {
  triggerLabel: string;
}

/**
 * Stories never mount the alert dialog open: in docs that backdrop would cover the page and
 * there is no state owner to close it. The trigger owns the state, like a real caller does.
 */
function ConfirmDemo({ triggerLabel, ...options }: ConfirmDemoProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex justify-center">
      <Button onClick={() => setOpen(true)}>{triggerLabel}</Button>
      <ConfirmDialog {...options} open={open} onResult={() => setOpen(false)} />
    </div>
  );
}

const meta = {
  title: "Shell/ConfirmDialog",
  component: ConfirmDemo,
  args: {
    triggerLabel: "Open dialog",
    title: 'Delete project "DOG"?',
    description: "This can't be undone.",
    confirmLabel: "Delete",
    destructive: true,
  },
} satisfies Meta<typeof ConfirmDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Destructive: Story = {};

export const NonDestructive: Story = {
  args: {
    triggerLabel: "Open dialog",
    title: "Archive project?",
    description: "The project stays available in exports.",
    confirmLabel: "Archive",
    destructive: false,
  },
};
