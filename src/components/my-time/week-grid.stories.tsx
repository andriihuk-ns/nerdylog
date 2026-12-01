import type { CSSProperties, ReactElement } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { IsoDate } from "@/contracts";
import type { DayDisplay } from "./day-status";
import { WeekGrid } from "./week-grid";
import type { MatrixCell, WeekMatrix } from "./week-matrix";

const WEEK: IsoDate[] = ["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05", "2026-12-06"];

function cell(hours: number, notes: string[] = []): MatrixCell {
  return { hours, notes, entryCount: hours > 0 ? 1 : 0 };
}

const MATRIX: WeekMatrix = {
  days: WEEK,
  rows: [
    {
      projectId: "dogteam",
      projectName: "DogTeamPro",
      cells: [cell(8, ["API /v2 pagination"]), cell(7.5), cell(0), cell(8), cell(4, ["Pairing on release"]), cell(0), cell(0)],
      total: 27.5,
    },
    {
      projectId: "internal",
      projectName: "Internal",
      cells: [cell(0), cell(0.5), cell(0), cell(0), cell(3), cell(0), cell(0)],
      total: 3.5,
    },
    {
      projectId: "dogfood",
      projectName: "Dogfood",
      cells: [cell(0), cell(0), cell(0), cell(0), cell(0.5), cell(0), cell(0)],
      total: 0.5,
    },
  ],
  dayStatus: ["work", "work", "vacation", "work", "work", "work", "work"],
  dayTotals: [8, 8, 0, 8, 7.5, 0, 0],
  weekTotal: 31.5,
};

const DISPLAY: DayDisplay[] = ["work", "work", "vacation", "work", "work", "weekend", "weekend"];

const noop = () => undefined;

/**
 * Stories have no app header, so the floating head's sticky offset is pushed off-screen.
 * In the app the same component pins the copied head under the 56px shell header.
 */
function noStickyHead(Story: () => ReactElement) {
  return (
    <div style={{ "--header-sticky-top": "-1000px" } as CSSProperties}>
      <Story />
    </div>
  );
}

/** The real week matrix from /my-time, with a mid-week vacation and a locked weekend. */
function WeekGridDemo() {
  return (
    <WeekGrid
      matrix={MATRIX}
      today="2026-12-01"
      display={DISPLAY}
      holidayNames={[{ date: "2026-12-03", name: "Office day" }]}
      addable={[
        { id: "new-project", name: "New project", disabledReason: null },
        { id: "shared-platform", name: "Shared platform", disabledReason: "Ask Dana for access" },
      ]}
      pendingKeys={[]}
      failedKey={null}
      onSaveCell={noop}
      onSetStatus={noop}
      onRemoveRow={noop}
      onAddProject={noop}
    />
  );
}

const meta = {
  title: "MyTime/WeekGrid",
  component: WeekGridDemo,
  decorators: [noStickyHead],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "The real weekly time table: editable hours, per-day status pills, task notes, totals, and the add-project row. Phone layout swaps to day cards below 768px.",
      },
    },
  },
} satisfies Meta<typeof WeekGridDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
