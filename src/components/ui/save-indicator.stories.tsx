import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SaveIndicator } from "./save-indicator";

const meta = {
  title: "UI/SaveIndicator",
  component: SaveIndicator,
  args: { state: { status: "saved", visible: true, message: null, seq: 1 } },
  decorators: [
    (Story) => (
      <div className="flex min-h-10 items-center gap-4 border-b pb-2">
        <span className="text-sm">Weekly standup channel</span>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SaveIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {
  args: { state: { status: "idle", visible: false, message: null, seq: 0 } },
};

export const Saving: Story = {
  args: { state: { status: "saving", visible: true, message: null, seq: 1 } },
};

export const Saved: Story = {};

export const Error: Story = {
  args: { state: { status: "error", visible: true, message: "Couldn't save. Try again.", seq: 2 } },
};
