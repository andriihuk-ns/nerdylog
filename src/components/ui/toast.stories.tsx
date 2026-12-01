import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { ToastState } from "@/hooks/use-toast";
import { Button } from "./button";
import { Toast } from "./toast";

interface ToastDemoProps {
  message: string;
  tone: ToastState["tone"];
  withRetry?: boolean;
}

/** Trigger-owned toast: nothing floats over the docs page until the button is pressed. */
function ToastDemo({ message, tone, withRetry = false }: ToastDemoProps) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const dismissible = tone !== "loading";
  return (
    <>
      <Button
        variant="outline"
        onClick={() =>
          setToast({
            id: Date.now(),
            message,
            tone,
            onRetry: withRetry ? () => setToast(null) : undefined,
          })
        }
      >
        Show toast
      </Button>
      <Toast toast={toast} onDismiss={dismissible ? () => setToast(null) : undefined} />
    </>
  );
}

const meta = {
  title: "UI/Toast",
  component: ToastDemo,
  args: { message: "Changes saved.", tone: "neutral", withRetry: false },
  parameters: { layout: "padded" },
} satisfies Meta<typeof ToastDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const Loading: Story = {
  args: { message: "Refreshing members…", tone: "loading" },
};

export const Error: Story = {
  args: { message: "Couldn't refresh members.", tone: "error", withRetry: true },
};
