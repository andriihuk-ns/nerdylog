import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Switch, type SwitchProps } from "./switch";

function ControlledSwitch(props: SwitchProps) {
  const [checked, setChecked] = useState(Boolean(props.checked));
  return <Switch {...props} checked={checked} onCheckedChange={setChecked} />;
}

const meta = {
  title: "UI/Switch",
  component: ControlledSwitch,
  args: { size: "default", disabled: false },
  argTypes: { size: { control: "inline-radio", options: ["sm", "default"] } },
} satisfies Meta<typeof ControlledSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};

export const On: Story = {
  args: { checked: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const DisabledOn: Story = {
  args: { disabled: true, checked: true },
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <ControlledSwitch size="sm" aria-label="Small switch" />
      <ControlledSwitch size="default" aria-label="Default switch" />
    </div>
  ),
};
