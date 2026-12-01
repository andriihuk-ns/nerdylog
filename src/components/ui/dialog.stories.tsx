import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./dialog";

const meta = {
  title: "UI/Dialog",
  component: Dialog,
  args: { defaultOpen: true },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit project</DialogTitle>
          <DialogDescription>Changes apply to everyone on the project.</DialogDescription>
        </DialogHeader>
        <div className="flex justify-end gap-2 p-4">
          <Button variant="outline">Cancel</Button>
          <Button>Save</Button>
        </div>
      </DialogContent>
    </Dialog>
  ),
};

export const Small: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Remove member?</DialogTitle>
          <DialogDescription>They lose access to this project immediately.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  ),
};

export const Triggered: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit project</DialogTitle>
          <DialogDescription>Changes apply to everyone on the project.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  ),
};
