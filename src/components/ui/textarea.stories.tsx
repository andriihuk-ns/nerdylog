import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Textarea } from "./textarea";

const meta = {
  title: "UI/Textarea",
  component: Textarea,
  args: { placeholder: "What are you working on today?", textareaSize: "md", variant: "default" },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "borderless"] },
    textareaSize: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex w-96 flex-col gap-3">
      <Textarea {...args} textareaSize="sm" placeholder="Small" />
      <Textarea {...args} textareaSize="md" placeholder="Medium" />
      <Textarea {...args} textareaSize="lg" placeholder="Large" />
    </div>
  ),
};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div className="flex w-96 flex-col gap-3">
      <Textarea {...args} defaultValue="Reviewing the November rollup." readOnly />
      <Textarea {...args} placeholder="Disabled" disabled />
      <Textarea {...args} defaultValue="Oops" aria-invalid />
    </div>
  ),
};
