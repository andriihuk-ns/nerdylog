/**
 * Storybook stand-ins for Next.js server actions.
 *
 * Components import actions from `@/app/...`; Storybook has no request scope or database,
 * so `.storybook/main.ts` resolves those specifiers here. Stories only render, so no action
 * body runs — a submit in a story is a no-op.
 */
export async function signOutAction(): Promise<void> {
  // No session to clear in Storybook.
}

export async function setLocaleAction(): Promise<void> {
  // Storybook keeps the English catalogue fixed.
}

export async function upsertOfficeAction(): Promise<unknown> {
  return { ok: true };
}
