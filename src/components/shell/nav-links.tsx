"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export interface NavItem {
  href: string;
  label: string;
}

/** Desktop nav (≥ 640px). On phones the same links live in the avatar menu (MobileNavItems). */
export function NavLinks({ items, label }: { items: NavItem[]; label: string }) {
  const pathname = usePathname() ?? "";
  return (
    <nav aria-label={label} className="hidden h-full items-stretch gap-1 sm:flex">
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "hit-target inline-flex h-full items-center rounded-none px-3 font-medium text-muted-foreground transition-colors duration-[var(--duration-fast)] ease-standard hover:text-primary",
              active && "text-primary",
            )}
          >
            <span className={cn("flex h-full items-center border-b-2 border-transparent", active && "border-primary")}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

/** The nav item matching the current path (desktop nav and the phone menu). */
export function useActiveHref(items: NavItem[]): string | null {
  const pathname = usePathname() ?? "";
  return items.find((i) => pathname === i.href || pathname.startsWith(`${i.href}/`))?.href ?? null;
}
