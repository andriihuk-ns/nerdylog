import Link from "next/link";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { MyProfile } from "@/contracts";
import { NerdylogLogo } from "@/components/brand/nerdylog-logo";
import { NavLinks, type NavItem } from "./nav-links";
import { UserMenu } from "./user-menu";

const NAV_ITEMS: NavItem[] = [
  { href: "/my-time", label: "My Time" },
  { href: "/team", label: "Team" },
  { href: "/admin", label: "Admin" },
];

const ADMIN: MyProfile = {
  userId: "user-admin",
  role: "admin",
  fullName: "Andrii Huk",
  email: "andrii@nerdylog.app",
  avatarUrl: null,
  title: "Engineering lead",
  timezone: "Europe/Kyiv",
  locale: "en",
};

const MEMBER: MyProfile = {
  userId: "user-member",
  role: "member",
  fullName: "Olena Kovalenko",
  email: "olena@nerdylog.app",
  avatarUrl: null,
  title: "Product designer",
  timezone: "Europe/Kyiv",
  locale: "uk",
};

/** Same markup as the dashboard layout: brand mark, role-aware nav and the avatar menu. */
function AppHeader({ profile, items }: { profile: MyProfile; items: NavItem[] }) {
  return (
    <header className="sticky top-0 z-30 border-b bg-background">
      <div className="mx-auto flex h-14 w-full max-w-[1280px] items-center gap-6 px-4 sm:px-6">
        <Link
          href="/my-time"
          className="hit-target -mx-1 inline-flex shrink-0 items-center rounded-sm px-1 text-foreground"
        >
          <NerdylogLogo height={19} />
        </Link>
        <NavLinks items={items} label="Main" />
        <div className="ml-auto">
          <UserMenu profile={profile} navItems={items} navLabel="Pages" />
        </div>
      </div>
    </header>
  );
}

const meta = {
  title: "Shell/AppHeader",
  component: AppHeader,
  args: { profile: ADMIN, items: NAV_ITEMS },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The real dashboard header: brand mark, role-aware nav and the avatar menu (theme, language, sign out). Open the avatar to inspect the menu.",
      },
    },
  },
} satisfies Meta<typeof AppHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Admin: Story = {};

export const Member: Story = {
  args: { profile: MEMBER, items: NAV_ITEMS.slice(0, 1) },
};
