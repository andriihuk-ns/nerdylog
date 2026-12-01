import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

const badgeVariants = cva(
  "inline-flex items-center justify-center gap-1.5 font-medium whitespace-nowrap transition-colors duration-[var(--duration-fast)] ease-standard select-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        neutral: "bg-muted text-foreground",
        outline: "bg-transparent text-muted-foreground ring-1 ring-border ring-inset",
        work: "bg-work-subtle text-work",
        warning: "bg-warning-subtle text-warning",
        pto: "bg-pto-subtle text-pto",
        holiday: "bg-holiday-subtle text-holiday",
        destructive: "bg-destructive/10 text-destructive dark:bg-destructive/20",
        mono: "bg-muted font-mono text-foreground",
        artifact:
          "border border-border bg-muted/70 text-foreground hover:border-ring hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      },
      size: {
        xs: "px-1.5 py-0.5 text-[11px] leading-4 [&_svg]:size-3",
        sm: "px-2 py-0.5 text-xs leading-4 [&_svg]:size-3.5",
        md: "px-2.5 py-1 text-xs leading-4 [&_svg]:size-3.5",
      },
      radius: {
        pill: "rounded-sm",
        full: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "neutral",
      size: "sm",
      radius: "pill",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  asChild?: boolean;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "neutral", size = "sm", radius = "pill", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot.Root : "span";
    return (
      <Comp
        ref={ref}
        data-slot="badge"
        data-variant={variant}
        data-size={size}
        className={cn(badgeVariants({ variant, size, radius, className }))}
        {...props}
      />
    );
  },
);
Badge.displayName = "Badge";

export { Badge, badgeVariants };
