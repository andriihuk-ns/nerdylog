import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PresetGroup, type PresetOption } from "./preset-group";

const durations: PresetOption<string>[] = [
  { value: "15", label: "15m" },
  { value: "30", label: "30m" },
  { value: "60", label: "1h" },
  { value: "120", label: "2h" },
];

function DurationPresets({ disabled, showCheck }: { disabled?: boolean; showCheck?: boolean }) {
  const [value, setValue] = useState<string | null>("30");
  return (
    <PresetGroup
      label="Quick duration"
      options={durations}
      value={value}
      onSelect={setValue}
      disabled={disabled}
      showCheck={showCheck}
    />
  );
}

const meta = {
  title: "UI/PresetGroup",
  component: DurationPresets,
  args: { disabled: false, showCheck: false },
} satisfies Meta<typeof DurationPresets>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithCheck: Story = {
  args: { showCheck: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};
