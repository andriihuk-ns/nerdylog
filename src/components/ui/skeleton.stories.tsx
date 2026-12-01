import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Skeleton } from "./skeleton";

const meta = {
  title: "UI/Skeleton",
  component: Skeleton,
  args: { variant: "rect", className: "size-24" },
  argTypes: { variant: { control: "inline-radio", options: ["rect", "circle", "text"] } },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Shapes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Skeleton variant="rect" className="h-24 w-64" />
      <Skeleton variant="circle" className="size-12" />
      <Skeleton variant="text" className="w-64" />
    </div>
  ),
};

export const CardPlaceholder: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-3 rounded-lg border bg-card p-6">
      <Skeleton variant="text" className="w-32" />
      <Skeleton variant="text" className="w-full" />
      <Skeleton variant="text" className="w-3/4" />
      <Skeleton variant="rect" className="h-20 w-full" />
    </div>
  ),
};
