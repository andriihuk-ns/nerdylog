"use client";

import * as React from "react";
import { cn } from "cn";
import { Label } from "@/components/ui/label";

export interface FormFieldControlProps {
  id: string;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
  "aria-required"?: true;
}

export interface FormFieldProps {
  id?: string;
  label: string;
  required?: boolean;
  helper?: React.ReactNode;
  error?: string | null;
  className?: string;
  children: React.ReactNode | ((controlProps: FormFieldControlProps) => React.ReactNode);
}

/**
 * Accessible form field wrapper: associates Label, helper text, and role="alert" error
 * via deterministic IDs (`aria-describedby`, `aria-invalid`).
 */
export function FormField({ id: idProp, label, required, helper, error, className, children }: FormFieldProps) {
  const autoId = React.useId();
  const id = idProp ?? autoId;
  const helperId = helper ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(" ") || undefined;

  const controlProps: FormFieldControlProps = {
    id,
    ...(error ? { "aria-invalid": true } : {}),
    ...(describedBy ? { "aria-describedby": describedBy } : {}),
    ...(required ? { "aria-required": true } : {}),
  };

  return (
    <div data-slot="form-field" className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {typeof children === "function" ? children(controlProps) : children}
      {helper ? (
        <p id={helperId} className="text-xs text-muted-foreground">
          {helper}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
