import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Heading, Numeric, Text } from "./typography";

const meta = {
  title: "UI/Typography",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Scale: Story = {
  render: () => (
    <div className="flex max-w-2xl flex-col gap-4">
      <Heading level={1} variant="display">
        My time
      </Heading>
      <Heading level={2} variant="title">
        Week of 24 November
      </Heading>
      <Heading level={3} variant="section">
        Hours by project
      </Heading>
      <Text variant="callout">A 15px callout for the standup plan and other secondary copy.</Text>
      <Text variant="body">Body copy sits at 14px with a 20px line height.</Text>
      <Text variant="caption" tone="muted">
        Caption · muted
      </Text>
      <Text variant="mono">{"{ hours: 32.5 }"}</Text>
    </div>
  ),
};

export const Tones: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Text tone="default">Default ink</Text>
      <Text tone="muted">Muted ink</Text>
      <Text tone="work">Work</Text>
      <Text tone="warning">Warning</Text>
      <Text tone="pto">Time off</Text>
      <Text tone="holiday">Holiday</Text>
      <Text tone="destructive">Destructive</Text>
    </div>
  ),
};

export const NumericScale: Story = {
  render: () => (
    <div className="flex items-baseline gap-6">
      <Numeric size="xs">12.5</Numeric>
      <Numeric size="sm">12.5</Numeric>
      <Numeric size="md">12.5</Numeric>
      <Numeric size="lg">12.5</Numeric>
      <Numeric size="xl">12.5</Numeric>
    </div>
  ),
};

export const Truncation: Story = {
  render: () => (
    <div className="w-48">
      <Text truncate>A very long project name that cannot fit the column width</Text>
    </div>
  ),
};
