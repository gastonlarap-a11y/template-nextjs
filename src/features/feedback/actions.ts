"use server";

import { z } from "zod";

import { feedbackSchema } from "./schema";

export type SubmitFeedbackResult = { ok: true } | { ok: false; error: string };

/**
 * Server action: re-validates the payload with the shared schema (client
 * validation is a UX nicety, never a security boundary) and returns a typed
 * result instead of throwing, so the form can render failures inline.
 */
export async function submitFeedback(
  input: unknown,
): Promise<SubmitFeedbackResult> {
  const parsed = feedbackSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: z.prettifyError(parsed.error) };
  }

  // Template placeholder: a real feature would persist via `apiClient` or a
  // database here. The delay makes the pending state observable.
  await new Promise((resolve) => setTimeout(resolve, 300));

  return { ok: true };
}
