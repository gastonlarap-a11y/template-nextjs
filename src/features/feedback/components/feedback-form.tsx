"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { submitFeedback } from "../actions";
import { feedbackSchema, type FeedbackInput } from "../schema";

type SubmitState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

const inputClassName = cn(
  "w-full rounded-lg border border-black/[.12] bg-white px-3 py-2 text-sm text-zinc-900",
  "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-zinc-700",
  "aria-[invalid=true]:border-red-600",
  "dark:border-white/[.16] dark:bg-zinc-950 dark:text-zinc-50 dark:focus-visible:outline-zinc-300",
);

/**
 * Reference client form: React Hook Form + the shared zod schema via
 * zodResolver, submitting through a server action that re-validates.
 * Validates on blur, re-validates on change after the first error, keeps
 * values on failure, and prevents double-submit while pending.
 */
export function FeedbackForm() {
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FeedbackInput>({
    resolver: zodResolver(feedbackSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitState({ status: "idle" });
    const result = await submitFeedback(values);
    if (result.ok) {
      setSubmitState({ status: "success" });
      reset();
    } else {
      // Keep the entered values so the user never loses input.
      setSubmitState({ status: "error", message: result.error });
    }
  });

  return (
    <form
      onSubmit={(event) => void onSubmit(event)}
      noValidate
      className="w-full max-w-md rounded-2xl border border-black/[.08] bg-white p-6 shadow-sm dark:border-white/[.12] dark:bg-zinc-950"
    >
      <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        Send feedback
      </h1>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Example vertical slice: shared zod schema, server action, RHF.
      </p>

      <div className="mt-5 flex flex-col gap-4">
        <div>
          <label
            htmlFor="feedback-email"
            className="mb-1 block text-sm font-medium text-zinc-900 dark:text-zinc-50"
          >
            Email
          </label>
          <input
            id="feedback-email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "feedback-email-error" : undefined}
            className={inputClassName}
            {...register("email")}
          />
          {errors.email ? (
            <p
              id="feedback-email-error"
              className="mt-1 text-sm text-red-600 dark:text-red-400"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="feedback-message"
            className="mb-1 block text-sm font-medium text-zinc-900 dark:text-zinc-50"
          >
            Message
          </label>
          <textarea
            id="feedback-message"
            rows={4}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={
              errors.message ? "feedback-message-error" : undefined
            }
            className={inputClassName}
            {...register("message")}
          />
          {errors.message ? (
            <p
              id="feedback-message-error"
              className="mt-1 text-sm text-red-600 dark:text-red-400"
            >
              {errors.message.message}
            </p>
          ) : null}
        </div>
      </div>

      <Button type="submit" disabled={isSubmitting} className="mt-5 w-full">
        {isSubmitting ? "Sending…" : "Send feedback"}
      </Button>

      {submitState.status === "success" ? (
        <p
          role="status"
          className="mt-3 text-sm text-green-700 dark:text-green-400"
        >
          Thanks! Your feedback was sent.
        </p>
      ) : null}
      {submitState.status === "error" ? (
        <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
          {submitState.message}
        </p>
      ) : null}
    </form>
  );
}
