import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const textVariants = cva("", {
  variants: {
    variant: {
      display: "text-2xl leading-8 font-semibold tracking-[-0.01em]",
      title: "text-lg leading-6 font-semibold",
      body: "text-sm leading-5 font-normal",
      "body-strong": "text-sm leading-5 font-medium",
      callout: "text-[15px] leading-[22px] font-normal",
      caption: "text-xs leading-4 font-medium",
      numeric: "tabular text-sm leading-5 font-medium",
      mono: "font-mono text-xs leading-4",
    },
    tone: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      work: "text-work",
      warning: "text-warning",
      pto: "text-pto",
      holiday: "text-holiday",
      destructive: "text-destructive",
    },
    truncate: {
      true: "truncate",
      false: "",
    },
    tabular: {
      true: "tabular",
      false: "",
    },
  },
  defaultVariants: {
    variant: "body",
    tone: "default",
    truncate: false,
    tabular: false,
  },
});

type TextElement = "p" | "span" | "div" | "strong" | "em" | "time" | "data";

export interface TextProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof textVariants> {
  as?: TextElement;
}

const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ as: Comp = "p", variant, tone, truncate, tabular, className, ...props }, ref) => {
    const Component = Comp as React.ElementType;
    return (
      <Component
        ref={ref}
        data-slot="text"
        data-variant={variant ?? "body"}
        className={cn(textVariants({ variant, tone, truncate, tabular, className }))}
        {...props}
      />
    );
  },
);
Text.displayName = "Text";

const headingVariants = cva("text-foreground", {
  variants: {
    variant: {
      display: "text-2xl leading-8 font-semibold tracking-[-0.01em]",
      title: "text-lg leading-6 font-semibold",
      section: "text-base leading-6 font-semibold",
    },
  },
  defaultVariants: {
    variant: "title",
  },
});

export interface HeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof headingVariants> {
  level?: 1 | 2 | 3 | 4;
}

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ level = 2, variant, className, ...props }, ref) => {
    const Comp = (`h${level}` as const) satisfies React.ElementType;
    return (
      <Comp
        ref={ref}
        data-slot="heading"
        data-variant={variant ?? "title"}
        className={cn(headingVariants({ variant, className }))}
        {...props}
      />
    );
  },
);
Heading.displayName = "Heading";

const numericVariants = cva("tabular", {
  variants: {
    size: {
      xs: "text-xs leading-4 font-medium",
      sm: "text-sm leading-5 font-medium",
      md: "text-base leading-6 font-semibold",
      lg: "text-xl leading-7 font-semibold",
      xl: "text-2xl leading-8 font-semibold tracking-[-0.01em]",
    },
    tone: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      work: "text-work",
      warning: "text-warning",
      pto: "text-pto",
      holiday: "text-holiday",
      destructive: "text-destructive",
    },
  },
  defaultVariants: {
    size: "sm",
    tone: "default",
  },
});

export interface NumericProps
  extends React.DataHTMLAttributes<HTMLDataElement>,
    VariantProps<typeof numericVariants> {
  as?: "data" | "span";
}

const Numeric = React.forwardRef<HTMLElement, NumericProps>(
  ({ as = "data", size, tone, className, ...props }, ref) => {
    const Comp = as as React.ElementType;
    return (
      <Comp
        ref={ref}
        data-slot="numeric"
        className={cn(numericVariants({ size, tone, className }))}
        {...props}
      />
    );
  },
);
Numeric.displayName = "Numeric";

export { Heading, Numeric, Text, headingVariants, numericVariants, textVariants };
