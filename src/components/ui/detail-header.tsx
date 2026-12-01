import * as React from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "cn";
import { Heading } from "@/components/ui/typography";

export interface DetailHeaderItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  value: React.ReactNode;
  ariaLabel?: string;
}

export interface DetailHeaderProps {
  backHref: string;
  backLabel: string;
  title: string;
  /** Set on the `<h1>` so the surrounding section can use `aria-labelledby`. */
  titleId?: string;
  leading?: React.ReactNode;
  items: readonly DetailHeaderItem[];
  action?: React.ReactNode;
  className?: string;
}

/**
 * Consolidated entity detail header: back link (44px target), optional avatar, Display title,
 * icon-led `<dl>` metadata facts with `sr-only` labels, and optional trailing action.
 */
export function DetailHeader({
  backHref,
  backLabel,
  title,
  titleId,
  leading,
  items,
  action,
  className,
}: DetailHeaderProps) {
  return (
    <header data-slot="detail-header" className={cn("flex flex-col gap-4", className)}>
      <Link
        href={backHref}
        className="hit-target inline-flex w-fit items-center gap-1 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <ChevronLeft className="size-4" aria-hidden />
        {backLabel}
      </Link>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 flex-1 items-start gap-4">
          {leading}
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Heading level={1} id={titleId} variant="display" className="truncate">
              {title}
            </Heading>
            {items.length > 0 ? (
              <dl className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                {items.map((item) => (
                  <div key={item.key} className="flex min-w-0 items-center gap-1.5">
                    <dt className="sr-only">{item.label}</dt>
                    <dd
                      aria-label={item.ariaLabel}
                      className="flex min-w-0 items-center gap-1.5"
                    >
                      <span aria-hidden className="flex shrink-0 items-center">
                        {item.icon}
                      </span>
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </div>
        {action}
      </div>
    </header>
  );
}
