import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ExportMenus } from "./export-menu";

/** The real Export menu used on My Time, Team and People: Week/Month → CSV/PDF. */
function ExportMenuDemo() {
  return (
    <div className="flex justify-center">
      <ExportMenus
        groups={{
          week: [
            { kind: "csv", href: "#week-csv" },
            { kind: "pdf", href: "#week-pdf" },
          ],
          month: [
            { kind: "csv", href: "#month-detail-csv", label: "Detail CSV" },
            { kind: "csv", href: "#month-pivot-csv", label: "Pivot CSV" },
            { kind: "pdf", href: "#month-pdf" },
          ],
        }}
      />
    </div>
  );
}

const meta = {
  title: "Shell/ExportMenu",
  component: ExportMenuDemo,
  parameters: {
    docs: {
      description: {
        component:
          "Opens a two-level menu (Week/Month → CSV/PDF). Selecting an item starts a real download in the app; in Storybook the request fails and shows the error toast, which is the failure state.",
      },
    },
  },
} satisfies Meta<typeof ExportMenuDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
