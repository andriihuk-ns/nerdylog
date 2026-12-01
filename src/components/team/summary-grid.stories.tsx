import type { CSSProperties, ReactElement } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { MonthWeek, RollupTotals, UserMonthRollup } from "@/contracts";
import { SummaryGrid } from "./summary-grid";

/** November 2026 starts mid-week, so the month has six clipped week buckets (amendment A2). */
const WEEKS: MonthWeek[] = [
  { weekIndex: 1, start: "2026-11-01", end: "2026-11-01" },
  { weekIndex: 2, start: "2026-11-02", end: "2026-11-08" },
  { weekIndex: 3, start: "2026-11-09", end: "2026-11-15" },
  { weekIndex: 4, start: "2026-11-16", end: "2026-11-22" },
  { weekIndex: 5, start: "2026-11-23", end: "2026-11-29" },
  { weekIndex: 6, start: "2026-11-30", end: "2026-11-30" },
];

type Bucket = [hours: number, days: number, vacSick: number, holidays: number];

function makeRow(userId: string, fullName: string, buckets: Bucket[]): UserMonthRollup {
  const weeks = WEEKS.map((week, i) => {
    const [hours, days, vacSick, holidays] = buckets[i] ?? [0, 0, 0, 0];
    return { ...week, hours, days, vacSick, holidays };
  });
  const total = weeks.reduce<RollupTotals>(
    (acc, w) => ({
      hours: acc.hours + w.hours,
      days: acc.days + w.days,
      vacSick: acc.vacSick + w.vacSick,
      holidays: acc.holidays + w.holidays,
    }),
    { hours: 0, days: 0, vacSick: 0, holidays: 0 },
  );
  return { userId, fullName, dailyNormHours: 8, month: "2026-11", weeks, total };
}

const ROWS: UserMonthRollup[] = [
  makeRow("user-admin", "Andrii Huk", [
    [0, 0, 0, 0],
    [40, 5, 0, 0],
    [36, 4.5, 8, 0],
    [40, 5, 0, 8],
    [32, 4, 0, 0],
    [8, 1, 0, 0],
  ]),
  makeRow("user-olena", "Olena Kovalenko", [
    [0, 0, 0, 0],
    [32, 4, 8, 0],
    [40, 5, 0, 0],
    [40, 5, 0, 8],
    [24, 3, 16, 0],
    [6, 0.75, 0, 0],
  ]),
  makeRow("user-danylo", "Danylo Shevchenko", [
    [0, 0, 0, 0],
    [40, 5, 0, 0],
    [40, 5, 0, 0],
    [40, 5, 0, 8],
    [40, 5, 0, 0],
    [8, 1, 0, 0],
  ]),
  makeRow("user-iryna", "Iryna Bondar", [
    [0, 0, 0, 0],
    [40, 5, 0, 0],
    [32, 4, 8, 0],
    [40, 5, 0, 8],
    [40, 5, 0, 0],
    [8, 1, 0, 0],
  ]),
];

/** The real /team Summary matrix: month-weeks × (Hours, Days, Vac/Sick, Holidays) + total. */
function SummaryGridDemo() {
  return (
    <SummaryGrid rows={ROWS} weeks={WEEKS} today="2026-11-18" avatars={{}} selfId="user-admin" />
  );
}

/** Stories have no app header; push the floating head's sticky offset off-screen. */
function noStickyHead(Story: () => ReactElement) {
  return (
    <div style={{ "--header-sticky-top": "-1000px" } as CSSProperties}>
      <Story />
    </div>
  );
}

const meta = {
  title: "Team/SummaryGrid",
  component: SummaryGridDemo,
  decorators: [noStickyHead],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "The real team summary matrix with sortable columns, pinned name and monthly total, and the phone card layout below 768px.",
      },
    },
  },
} satisfies Meta<typeof SummaryGridDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
