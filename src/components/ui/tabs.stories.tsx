import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

const meta = {
  title: "UI/Tabs",
  component: Tabs,
  args: { defaultValue: "people" },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

function Panels() {
  return (
    <>
      <TabsList aria-label="Office sections" className="w-full">
        <TabsTrigger value="people">People</TabsTrigger>
        <TabsTrigger value="holidays">Holidays</TabsTrigger>
      </TabsList>
      <TabsContent value="people" className="pt-3 text-sm text-muted-foreground">
        12 people work from this office.
      </TabsContent>
      <TabsContent value="holidays" className="pt-3 text-sm text-muted-foreground">
        3 public holidays in 2026.
      </TabsContent>
    </>
  );
}

export const Default: Story = {
  render: (args) => (
    <Tabs {...args}>
      <Panels />
    </Tabs>
  ),
};

export const Line: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList variant="line" aria-label="Office sections" className="w-full">
        <TabsTrigger value="people">People</TabsTrigger>
        <TabsTrigger value="holidays">Holidays</TabsTrigger>
      </TabsList>
      <TabsContent value="people" className="pt-3 text-sm text-muted-foreground">
        12 people work from this office.
      </TabsContent>
      <TabsContent value="holidays" className="pt-3 text-sm text-muted-foreground">
        3 public holidays in 2026.
      </TabsContent>
    </Tabs>
  ),
};
