import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ConfirmDialog } from "@/components/shell/confirm-dialog";

const meta = {
  title: "Shell/ConfirmDialog",
  component: ConfirmDialog,
  args: {
    open: true,
    title: 'Delete project "DOG"?',
    description: "This can't be undone.",
    confirmLabel: "Delete",
    onResult: () => {},
  },
} satisfies Meta<typeof ConfirmDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Destructive: Story = {};

export const NonDestructive: Story = {
  args: {
    title: "Archive project?",
    description: "The project stays available in exports.",
    confirmLabel: "Archive",
    destructive: false,
  },
};
