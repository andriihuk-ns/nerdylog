import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const skeletonVariants = cva("bg-muted motion-safe:animate-pulse", {
  variants: {
    variant: {
      rect: "rounded-md",
      circle: "rounded-full",
      text: "h-4 rounded-sm",
    },
  },
  defaultVariants: {
    variant: "rect",
  },
});

export interface SkeletonProps
  extends React.ComponentPropsWithoutRef<"div">,
    VariantProps<typeof skeletonVariants> {}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = "rect", ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-slot="skeleton"
        data-variant={variant}
        className={cn(skeletonVariants({ variant, className }))}
        {...props}
      />
    );
  },
);
Skeleton.displayName = "Skeleton";

export { Skeleton, skeletonVariants };
