import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge, type BadgeProps } from "./badge";

const variants: NonNullable<BadgeProps["variant"]>[] = [
  "neutral",
  "outline",
  "work",
  "warning",
  "pto",
  "holiday",
  "destructive",
  "mono",
  "artifact",
];

const meta = {
  title: "UI/Badge",
  component: Badge,
  args: { children: "Work", variant: "work", size: "sm" },
  argTypes: {
    variant: { control: "select", options: variants },
    size: { control: "inline-radio", options: ["xs", "sm", "md"] },
    radius: { control: "inline-radio", options: ["pill", "full"] },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      {variants.map((variant) => (
        <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge {...args} size="xs">
        Extra small
      </Badge>
      <Badge {...args} size="sm">
        Small
      </Badge>
      <Badge {...args} size="md">
        Medium
      </Badge>
    </div>
  ),
};

export const Mono: Story = {
  args: { variant: "mono", children: "DOG-1364" },
};

export const FullRadius: Story = {
  args: { variant: "pto", radius: "full", children: "Vacation" },
};
