import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const textareaVariants = cva(
  "flex field-sizing-content w-full transition-colors outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 read-only:bg-muted/40 read-only:text-muted-foreground aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  {
    variants: {
      variant: {
        default:
          "rounded-lg border border-input bg-card px-3 py-2 hover:border-input-hover focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/60",
        borderless: "rounded-none border-0 bg-transparent p-0 focus-visible:ring-0",
      },
      textareaSize: {
        sm: "min-h-14 text-sm",
        md: "min-h-20 text-base md:text-sm",
        lg: "min-h-28 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      textareaSize: "md",
    },
  },
);

export interface TextareaProps
  extends React.ComponentPropsWithoutRef<"textarea">,
    VariantProps<typeof textareaVariants> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, variant = "default", textareaSize = "md", ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        data-slot="textarea"
        data-variant={variant}
        className={cn(textareaVariants({ variant, textareaSize, className }))}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea, textareaVariants };
