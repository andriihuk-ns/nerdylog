"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * Search field with leading icon, Escape-to-clear, and a 44x44px clear button.
 */
export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ value, onChange, label, placeholder, disabled, className }, ref) => {
    const t = useTranslations("common");
    return (
      <div className={cn("relative min-w-0", className)}>
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <Input
          ref={ref}
          type="search"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && value) {
              e.stopPropagation();
              onChange("");
            }
          }}
          aria-label={label}
          placeholder={placeholder ?? label}
          className="h-11 pr-11 pl-9 [&::-webkit-search-cancel-button]:hidden"
        />
        {value ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-md"
            disabled={disabled}
            onClick={() => onChange("")}
            aria-label={t("clearSearch")}
            className="hit-target absolute top-1/2 right-0 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" aria-hidden />
          </Button>
        ) : null}
      </div>
    );
  },
);
SearchInput.displayName = "SearchInput";
