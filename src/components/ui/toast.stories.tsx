import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Toast } from "./toast";

const meta = {
  title: "UI/Toast",
  component: Toast,
  parameters: { layout: "fullscreen" },
  args: {
    toast: { id: 1, message: "Changes saved.", tone: "neutral" },
    onDismiss: () => {},
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const Loading: Story = {
  args: { toast: { id: 2, message: "Refreshing members…", tone: "loading" }, onDismiss: undefined },
};

export const Error: Story = {
  args: {
    toast: { id: 3, message: "Couldn't refresh members.", tone: "error", onRetry: () => {} },
  },
};

export const Empty: Story = {
  args: { toast: null },
};
