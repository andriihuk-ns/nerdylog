import * as React from "react";
import { cn } from "cn";
import { Heading, Text } from "@/components/ui/typography";

export interface MetricCardProps {
  id: string;
  title: string;
  subtitle?: string;
  empty?: string;
  children?: React.ReactNode;
  className?: string;
}

/**
 * Shared summary card shell (`rounded-lg border bg-card p-6`) for month totals, project hours, and PTO balance.
 */
export function MetricCard({ id, title, subtitle, empty, children, className }: MetricCardProps) {
  return (
    <section
      aria-labelledby={id}
      data-slot="metric-card"
      className={cn("flex flex-col gap-4 rounded-lg border bg-card p-6", className)}
    >
      <div className="flex items-baseline justify-between gap-2">
        <Heading level={2} id={id} variant="section">
          {title}
        </Heading>
        {subtitle ? (
          <Text as="span" variant="caption" tone="muted" tabular>
            {subtitle}
          </Text>
        ) : null}
      </div>
      {empty ? (
        <Text tone="muted">{empty}</Text>
      ) : (
        children
      )}
    </section>
  );
}
