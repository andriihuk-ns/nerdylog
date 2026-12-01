import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Plus } from "lucide-react";
import { Button, type ButtonSize, type ButtonVariant } from "./button";

const variants: ButtonVariant[] = ["default", "outline", "secondary", "ghost", "destructive", "link"];
const sizes: ButtonSize[] = ["xs", "sm", "default", "md", "lg", "xl"];

const meta = {
  title: "UI/Button",
  component: Button,
  args: { children: "Save changes", variant: "default", size: "default" },
  argTypes: {
    variant: { control: "select", options: variants },
    size: { control: "select", options: sizes },
    onClick: { action: "clicked" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {sizes.map((size) => (
        <Button key={size} {...args} size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
};

export const Loading: Story = {
  args: { loading: true, children: "Saving…" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const WithIcon: Story = {
  render: (args) => (
    <Button {...args}>
      <Plus aria-hidden />
      New project
    </Button>
  ),
};

export const AsLink: Story = {
  args: { variant: "link" },
  render: (args) => (
    <Button {...args} asChild>
      <a href="#projects">Open projects</a>
    </Button>
  ),
};
