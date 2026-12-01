import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DatePicker, type DatePickerMode } from "./date-picker";

interface PickerDemoProps {
  mode?: DatePickerMode;
  initialValue: string;
  triggerText?: string;
}

function PickerDemo({ mode = "date", initialValue, triggerText }: PickerDemoProps) {
  const [value, setValue] = useState(initialValue);
  return <DatePicker value={value} mode={mode} label="Period" onChange={setValue} triggerText={triggerText} />;
}

const meta = {
  title: "UI/DatePicker",
  component: PickerDemo,
  args: { mode: "date", initialValue: "2026-11-24" },
  argTypes: { mode: { control: "inline-radio", options: ["date", "week", "month", "year"] } },
} satisfies Meta<typeof PickerDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Date: Story = {};

export const Week: Story = {
  args: { mode: "week", initialValue: "2026-11-24" },
};

export const Month: Story = {
  args: { mode: "month", initialValue: "2026-11" },
};

export const Year: Story = {
  args: { mode: "year", initialValue: "2026" },
};

export const TriggerText: Story = {
  args: { mode: "month", initialValue: "2026-11", triggerText: "November 2026" },
};
