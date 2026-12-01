import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const inputVariants = cva(
  "w-full min-w-0 transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 read-only:bg-muted/40 read-only:text-muted-foreground aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  {
    variants: {
      variant: {
        default:
          "rounded-lg border border-input bg-card hover:border-input-hover focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/60",
        inline:
          "rounded-none border-0 bg-transparent text-right tabular focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-invalid:ring-destructive",
        mono:
          "rounded-lg border border-input bg-card font-mono hover:border-input-hover focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/60",
      },
      inputSize: {
        sm: "h-9 px-2.5 py-1 text-sm",
        md: "h-11 px-3 py-2 text-base md:text-sm",
        lg: "h-12 px-3.5 py-2.5 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      inputSize: "md",
    },
  },
);

export interface InputProps
  extends Omit<React.ComponentPropsWithoutRef<"input">, "size">,
    VariantProps<typeof inputVariants> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, variant = "default", inputSize = "md", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        data-slot="input"
        data-variant={variant}
        data-size={inputSize}
        className={cn(inputVariants({ variant, inputSize, className }))}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input, inputVariants };
