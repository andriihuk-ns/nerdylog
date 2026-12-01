import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BriefcaseBusiness, Mail, MapPin, Shield } from "lucide-react";
import { Avatar, AvatarFallback } from "./avatar";
import { DetailHeader } from "./detail-header";

const meta = {
  title: "UI/DetailHeader",
  component: DetailHeader,
  args: {
    backHref: "/team",
    backLabel: "Back to Team",
    title: "Olena Kovalenko",
    items: [
      { key: "position", label: "Position", icon: <BriefcaseBusiness className="size-4" />, value: "Frontend engineer" },
      { key: "email", label: "Email", icon: <Mail className="size-4" />, value: "olena@example.com" },
      { key: "office", label: "Office", icon: <MapPin className="size-4" />, value: "UA · Kyiv" },
      { key: "role", label: "Role", icon: <Shield className="size-4" />, value: "Member" },
    ],
  },
} satisfies Meta<typeof DetailHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithAvatar: Story = {
  render: (args) => (
    <DetailHeader
      {...args}
      leading={
        <Avatar size="xl">
          <AvatarFallback>OK</AvatarFallback>
        </Avatar>
      }
    />
  ),
};

export const WithAction: Story = {
  render: (args) => (
    <DetailHeader
      {...args}
      action={
        <button type="button" className="hit-target rounded-full border px-4 py-2 text-sm font-medium">
          Edit profile
        </button>
      }
    />
  ),
};

export const NoFacts: Story = {
  args: { items: [] },
};
