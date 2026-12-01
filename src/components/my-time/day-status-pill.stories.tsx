import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { DayDisplay } from "./day-status";
import { DayStatusPill } from "./day-status-pill";

interface StatusDemoProps {
  initial: DayDisplay;
  weekend?: boolean;
  holidayName?: string;
}

/** Stateful wrapper so picking an option updates the pill, like the real grid does. */
function StatusDemo({ initial, weekend = false, holidayName }: StatusDemoProps) {
  const [status, setStatus] = useState<DayDisplay>(initial);
  return (
    <div className="flex justify-center">
      <div className="w-40">
        <DayStatusPill
          status={status}
          dayLabel="Tue, Dec 1"
          weekend={weekend}
          hasHours={status === "work"}
          holidayName={holidayName}
          onChange={setStatus}
        />
      </div>
    </div>
  );
}

const meta = {
  title: "MyTime/DayStatusPill",
  component: StatusDemo,
  args: { initial: "work" },
  parameters: {
    docs: {
      description: {
        component: "Per-day status menu: Work / Vacation / Sick, plus Weekend on Sat–Sun and the office holiday.",
      },
    },
  },
} satisfies Meta<typeof StatusDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Work: Story = {};

export const Vacation: Story = {
  args: { initial: "vacation" },
};

export const Weekend: Story = {
  args: { initial: "weekend", weekend: true },
};

export const Holiday: Story = {
  args: { initial: "holiday", holidayName: "Office day" },
};
