import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SearchInput, type SearchInputProps } from "./search-input";

interface SearchDemoProps extends Omit<SearchInputProps, "value" | "onChange" | "label" | "placeholder"> {
  initialValue?: string;
}

function SearchDemo({ initialValue = "", ...props }: SearchDemoProps) {
  const [value, setValue] = useState(initialValue);
  return <SearchInput {...props} value={value} onChange={setValue} label="Search people" placeholder="Search by name or email" />;
}

const meta = {
  title: "UI/SearchInput",
  component: SearchDemo,
  args: { disabled: false },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SearchDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const WithValue: Story = {
  args: { initialValue: "olena" },
};

export const Disabled: Story = {
  args: { disabled: true, initialValue: "olena" },
};
