import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "./input";

const meta = {
  title: "UI/Input",
  component: Input,
  args: { placeholder: "Search projects", inputSize: "md", variant: "default" },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "inline", "mono"] },
    inputSize: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex w-80 flex-col gap-3">
      <Input {...args} variant="default" placeholder="Default field" />
      <Input {...args} variant="inline" defaultValue="2.5" aria-label="Inline hours" />
      <Input {...args} variant="mono" placeholder="DOG-1364" />
    </div>
  ),
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex w-80 flex-col gap-3">
      <Input {...args} inputSize="sm" placeholder="Small" />
      <Input {...args} inputSize="md" placeholder="Medium" />
      <Input {...args} inputSize="lg" placeholder="Large" />
    </div>
  ),
};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex w-80 flex-col gap-3">
      <Input {...args} placeholder="Read only" readOnly defaultValue="nguyen@example.com" />
      <Input {...args} placeholder="Disabled" disabled />
      <Input {...args} placeholder="Invalid" aria-invalid defaultValue="not-an-email" />
    </div>
  ),
};
