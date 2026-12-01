"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";

export interface PresetOption<T extends string | number> {
  value: T;
  label: string;
}

export interface PresetGroupProps<T extends string | number> {
  label: string;
  options: readonly PresetOption<T>[];
  value: T | null;
  onSelect: (value: T) => void;
  disabled?: boolean;
  showCheck?: boolean;
  className?: string;
  itemClassName?: string;
}

/**
 * Toggleable preset button group (used for quick durations and monthly allocation presets).
 * Ensures 44px minimum touch targets and `aria-pressed` semantics.
 */
export function PresetGroup<T extends string | number>({
  label,
  options,
  value,
  onSelect,
  disabled = false,
  showCheck = false,
  className,
  itemClassName,
}: PresetGroupProps<T>) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap items-center gap-1.5", className)}>
      {options.map((option) => {
        const selected = value === option.value;
        return (
          <Button
            key={String(option.value)}
            type="button"
            variant={selected ? "default" : "outline"}
            size="sm"
            disabled={disabled}
            aria-pressed={selected}
            onClick={() => onSelect(option.value)}
            className={cn("min-h-11 tabular sm:min-h-9", itemClassName)}
          >
            {showCheck && selected ? <Check aria-hidden className="size-3.5" /> : null}
            {option.label}
          </Button>
        );
      })}
    </div>
  );
}
