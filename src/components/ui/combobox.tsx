"use client";

import * as React from "react";
import { Check, ChevronDown, LoaderCircle } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export interface ComboboxOption<T extends string = string> {
  value: T;
  label: string;
  keywords?: string;
  disabled?: boolean;
  disabledReason?: string;
  leading?: React.ReactNode;
}

export interface ComboboxProps<T extends string = string> {
  id?: string;
  value: T | null;
  options: readonly ComboboxOption<T>[];
  onChange: (value: T | null) => void;
  placeholder: string;
  searchPlaceholder: string;
  emptyLabel: string;
  clearLabel?: string;
  allowClear?: boolean;
  loading?: boolean;
  loadingLabel?: string;
  disabled?: boolean;
  invalid?: boolean;
  error?: string | null;
  "aria-label"?: string;
  "aria-describedby"?: string;
  onOpenChange?: (open: boolean) => void;
  renderValue?: (selected: ComboboxOption<T> | undefined) => React.ReactNode;
  renderOption?: (option: ComboboxOption<T>, selected: boolean) => React.ReactNode;
  filterOption?: (option: ComboboxOption<T>, query: string) => boolean;
  className?: string;
  popoverClassName?: string;
}

function defaultFilter<T extends string>(option: ComboboxOption<T>, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    option.label.toLowerCase().includes(q) ||
    (option.keywords?.toLowerCase().includes(q) ?? false)
  );
}

/**
 * Accessible searchable combobox molecule (Popover + Input + listbox + roving active descendant).
 * Uses trigger-matched popover width and 44px hit targets across trigger, search input, and rows.
 */
export function Combobox<T extends string = string>({
  id,
  value,
  options,
  onChange,
  placeholder,
  searchPlaceholder,
  emptyLabel,
  clearLabel,
  allowClear = false,
  loading = false,
  loadingLabel,
  disabled = false,
  invalid = false,
  error,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
  onOpenChange,
  renderValue,
  renderOption,
  filterOption = defaultFilter,
  className,
  popoverClassName,
}: ComboboxProps<T>) {
  const autoId = React.useId();
  const baseId = id ?? autoId;
  const listId = `${baseId}-listbox`;
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);

  const selected = React.useMemo(
    () => (value !== null ? options.find((o) => o.value === value) : undefined),
    [options, value],
  );

  const visible = React.useMemo(
    () => options.filter((o) => filterOption(o, query)),
    [options, query, filterOption],
  );

  const items = React.useMemo(() => {
    const list: Array<
      | { kind: "clear"; id: string; disabled: false }
      | { kind: "option"; id: string; option: ComboboxOption<T>; disabled: boolean }
    > = [];
    if (allowClear && clearLabel) {
      list.push({ kind: "clear", id: `${baseId}-opt-clear`, disabled: false });
    }
    visible.forEach((option) => {
      list.push({
        kind: "option",
        id: `${baseId}-opt-${option.value}`,
        option,
        disabled: Boolean(option.disabled),
      });
    });
    return list;
  }, [allowClear, clearLabel, visible, baseId]);

  const activeItem = items[activeIndex];
  const firstEnabled = items.findIndex((item) => !item.disabled);

  function setPopoverOpen(next: boolean) {
    setOpen(next);
    if (next) {
      setQuery("");
      const selectedIdx = items.findIndex(
        (item) => item.kind === "option" && item.option.value === value && !item.disabled,
      );
      setActiveIndex(selectedIdx >= 0 ? selectedIdx : Math.max(0, firstEnabled));
    }
    onOpenChange?.(next);
  }

  function moveActive(step: 1 | -1) {
    if (items.length === 0) return;
    for (let i = 1; i <= items.length; i++) {
      const idx = (activeIndex + step * i + items.length) % items.length;
      if (!items[idx]?.disabled) {
        setActiveIndex(idx);
        return;
      }
    }
  }

  function selectItem(idx: number) {
    const item = items[idx];
    if (!item || item.disabled) return;
    onChange(item.kind === "clear" ? null : item.option.value);
    setPopoverOpen(false);
  }

  function onSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      moveActive(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      moveActive(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      if (firstEnabled >= 0) setActiveIndex(firstEnabled);
    } else if (e.key === "End") {
      e.preventDefault();
      for (let i = items.length - 1; i >= 0; i--) {
        if (!items[i]?.disabled) {
          setActiveIndex(i);
          break;
        }
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      selectItem(activeIndex);
    } else if (e.key === "Escape") {
      e.stopPropagation();
      setPopoverOpen(false);
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <Popover open={open} onOpenChange={setPopoverOpen}>
        <PopoverTrigger asChild>
          <Button
            id={id}
            type="button"
            variant="outline"
            role="combobox"
            disabled={disabled}
            aria-label={ariaLabel}
            aria-expanded={open}
            aria-controls={listId}
            aria-invalid={invalid || Boolean(error) || undefined}
            aria-describedby={ariaDescribedBy}
            className={cn(
              "hit-target h-11 w-full justify-between rounded-lg border-input bg-card px-3 font-normal hover:border-input-hover hover:bg-card",
              className,
            )}
          >
            <span className={cn("min-w-0 truncate text-left", !selected && "text-muted-foreground")}>
              {renderValue ? renderValue(selected) : selected ? selected.label : placeholder}
            </span>
            <ChevronDown className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          collisionPadding={8}
          className={cn("w-[var(--radix-popover-trigger-width)] min-w-64 gap-2 p-2", popoverClassName)}
        >
          <Input
            value={query}
            onChange={(e) => {
              const nextQuery = e.target.value;
              setQuery(nextQuery);
              const nextVisible = options.filter((o) => filterOption(o, nextQuery));
              if (allowClear && clearLabel) {
                setActiveIndex(0);
              } else {
                const idx = nextVisible.findIndex((o) => !o.disabled);
                setActiveIndex(idx >= 0 ? idx : 0);
              }
            }}
            onKeyDown={onSearchKeyDown}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            aria-controls={listId}
            aria-activedescendant={activeItem && !activeItem.disabled ? activeItem.id : undefined}
            autoFocus
            className="h-11"
          />
          {loading && loadingLabel ? (
            <p role="status" className="flex items-center gap-1.5 px-2 text-xs text-muted-foreground">
              <LoaderCircle aria-hidden className="size-3.5 motion-safe:animate-spin" />
              {loadingLabel}
            </p>
          ) : null}
          {error ? (
            <p role="alert" className="px-2 text-xs text-destructive">
              {error}
            </p>
          ) : null}
          <ul
            id={listId}
            role="listbox"
            className="max-h-60 overflow-y-auto"
          >
            {items.length === 0 || (allowClear && clearLabel && visible.length === 0 && query.trim() !== "") ? (
              <li className="px-2.5 py-2 text-sm text-muted-foreground">{emptyLabel}</li>
            ) : (
              items.map((item, index) => {
                const active = index === activeIndex && !item.disabled;
                if (item.kind === "clear") {
                  const isSelected = value === null;
                  return (
                    <li key={item.id} id={item.id} role="option" aria-selected={isSelected}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => selectItem(index)}
                        className={cn(
                          "flex min-h-11 w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-sm text-muted-foreground",
                          active && "bg-accent text-accent-foreground",
                        )}
                      >
                        <span>{clearLabel}</span>
                        {isSelected ? <Check className="size-4 shrink-0" aria-hidden /> : null}
                      </button>
                    </li>
                  );
                }
                const { option } = item;
                const isSelected = value === option.value;
                return (
                  <li
                    key={item.id}
                    id={item.id}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={option.disabled || undefined}
                  >
                    <button
                      type="button"
                      disabled={option.disabled}
                      onMouseEnter={() => !option.disabled && setActiveIndex(index)}
                      onClick={() => selectItem(index)}
                      className={cn(
                        "flex min-h-11 w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-sm",
                        option.disabled ? "cursor-not-allowed opacity-60" : active && "bg-accent text-accent-foreground",
                      )}
                    >
                      <span className="flex min-w-0 flex-1 items-center gap-2">
                        {option.leading}
                        {renderOption ? renderOption(option, isSelected) : <span className="truncate">{option.label}</span>}
                      </span>
                      {option.disabledReason ? (
                        <span className="shrink-0 text-xs text-muted-foreground">{option.disabledReason}</span>
                      ) : isSelected ? (
                        <Check className="size-4 shrink-0" aria-hidden />
                      ) : null}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  );
}
