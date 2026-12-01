import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { NotFoundPanel } from "./not-found-panel";

const meta = {
  title: "Shell/NotFoundPage",
  component: NotFoundPanel,
  args: {
    code: "404",
    title: "Page not found",
    description: "The page you're looking for doesn't exist, or it moved somewhere else.",
    actionLabel: "Back to My Time",
  },
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof NotFoundPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
