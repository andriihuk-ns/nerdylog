import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Combobox, type ComboboxOption } from "./combobox";

const projects: ComboboxOption[] = [
  { value: "dogfood", label: "Dogfood", keywords: "internal" },
  { value: "nerdylog", label: "Nerdylog", keywords: "tempo time tracking" },
  { value: "platform", label: "Platform", keywords: "infra" },
  { value: "legacy", label: "Legacy import", keywords: "archive", disabled: true, disabledReason: "Read-only" },
];

function ProjectPicker({ disabled, loading }: { disabled?: boolean; loading?: boolean }) {
  const [value, setValue] = useState<string | null>("nerdylog");
  return (
    <div className="w-80">
      <Combobox
        value={value}
        options={projects}
        onChange={setValue}
        placeholder="Pick a project"
        searchPlaceholder="Search projects…"
        emptyLabel="No projects match."
        clearLabel="No project"
        allowClear
        loading={loading}
        loadingLabel="Loading projects…"
        disabled={disabled}
        aria-label="Project"
      />
    </div>
  );
}

const meta = {
  title: "UI/Combobox",
  component: ProjectPicker,
  args: { disabled: false, loading: false },
} satisfies Meta<typeof ProjectPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = {
  args: { loading: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};
