import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { MetricCard } from "./metric-card";
import { Numeric } from "./typography";

const meta = {
  title: "UI/MetricCard",
  component: MetricCard,
  args: { id: "metric-title", title: "Hours by project", subtitle: "November 2026" },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MetricCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <MetricCard {...args}>
      <dl className="flex flex-col">
        {[
          ["Nerdylog", "18.5h"],
          ["Dogfood", "9h"],
          ["Internal", "5h"],
        ].map(([name, hours]) => (
          <div key={name} className="flex items-baseline justify-between gap-4 border-b py-2 last:border-b-0">
            <dt className="truncate font-medium">{name}</dt>
            <dd className="tabular font-medium">{hours}</dd>
          </div>
        ))}
      </dl>
    </MetricCard>
  ),
};

export const Stats: Story = {
  args: { id: "totals-title", title: "Month totals", subtitle: "November 2026" },
  render: (args) => (
    <MetricCard {...args}>
      <dl className="grid grid-cols-2 gap-4">
        {[
          ["Hours", "32.5"],
          ["Days", "4.1"],
          ["Vacation / sick", "2"],
          ["Holidays", "1"],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
            <dd>
              <Numeric as="span" size="lg">
                {value}
              </Numeric>
            </dd>
          </div>
        ))}
      </dl>
    </MetricCard>
  ),
};

export const Empty: Story = {
  args: { empty: "No hours logged this month yet." },
};
