import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./form-field";
import { Input } from "./input";

const meta = {
  title: "UI/FormField",
  component: FormField,
  args: { label: "Work email", helper: "We only use this to reach you about projects.", children: () => null },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="w-80">
      <FormField {...args}>
        {(control) => <Input {...control} placeholder="you@example.com" />}
      </FormField>
    </div>
  ),
};

export const Required: Story = {
  args: { required: true },
  render: (args) => (
    <div className="w-80">
      <FormField {...args}>
        {(control) => <Input {...control} placeholder="you@example.com" />}
      </FormField>
    </div>
  ),
};

export const WithError: Story = {
  args: { error: "Enter a valid email address." },
  render: (args) => (
    <div className="w-80">
      <FormField {...args}>
        {(control) => <Input {...control} defaultValue="not-an-email" />}
      </FormField>
    </div>
  ),
};

export const WithoutHelper: Story = {
  args: { helper: undefined, label: "Project code" },
  render: (args) => (
    <div className="w-80">
      <FormField {...args}>
        {(control) => <Input {...control} placeholder="DOG" />}
      </FormField>
    </div>
  ),
};
