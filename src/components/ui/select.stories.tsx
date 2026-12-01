import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

const offices = [
  { value: "ua", label: "UA · Kyiv" },
  { value: "pl", label: "PL · Warsaw" },
  { value: "de", label: "DE · Berlin" },
];

const meta = {
  title: "UI/Select",
  component: Select,
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultValue: "ua" },
  render: (args) => (
    <Select {...args}>
      <SelectTrigger aria-label="Office">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {offices.map((office) => (
          <SelectItem key={office.value} value={office.value}>
            {office.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
};

export const Placeholder: Story = {
  render: () => (
    <Select>
      <SelectTrigger aria-label="Office">
        <SelectValue placeholder="Choose an office" />
      </SelectTrigger>
      <SelectContent>
        {offices.map((office) => (
          <SelectItem key={office.value} value={office.value}>
            {office.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Select disabled defaultValue="ua">
      <SelectTrigger aria-label="Office">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {offices.map((office) => (
          <SelectItem key={office.value} value={office.value}>
            {office.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
};
