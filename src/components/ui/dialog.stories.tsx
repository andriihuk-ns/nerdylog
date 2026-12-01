import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./dialog";

interface DialogDemoProps {
  title: string;
  description: string;
  triggerLabel: string;
  size?: "sm" | "md" | "lg";
}

/** Trigger-owned dialog: stories start closed so the docs page stays usable. */
function DialogDemo({ title, description, triggerLabel, size = "lg" }: DialogDemoProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex justify-center">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="outline">{triggerLabel}</Button>
        </DialogTrigger>
        <DialogContent size={size} className="p-5">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{description}</DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Save</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

const meta = {
  title: "UI/Dialog",
  component: DialogDemo,
  args: {
    title: "Edit project",
    description: "Changes apply to everyone on the project.",
    triggerLabel: "Open dialog",
  },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
} satisfies Meta<typeof DialogDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = {
  args: {
    title: "Remove member?",
    description: "They lose access to this project immediately.",
    triggerLabel: "Remove member",
    size: "sm",
  },
};
