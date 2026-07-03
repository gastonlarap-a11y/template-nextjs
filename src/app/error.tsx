"use client";

import { useEffect } from "react";

/**
 * Route-segment error boundary (Next.js App Router).
 *
 * Recovery uses `unstable_retry` (added in Next.js 16.2.0), which re-fetches
 * and re-renders the segment's Server Components — the right behavior for
 * transient data failures. `reset` is kept as a fallback for environments where
 * `unstable_retry` is unavailable; it clears the error state without re-fetching.
 */
export default function Error({
  error,
  reset,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  reset: () => void;
  unstable_retry?: () => void;
}) {
  useEffect(() => {
    // Forward to an error reporting service in a real deployment.
    console.error(error);
  }, [error]);

  const handleRetry = () => {
    if (typeof unstable_retry === "function") {
      unstable_retry();
      return;
    }
    reset();
  };

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-8 text-center">
      <h2 className="text-xl font-semibold tracking-tight">
        Something went wrong
      </h2>
      <p className="max-w-md text-sm text-zinc-500 dark:text-zinc-400">
        An unexpected error occurred while rendering this section. You can try
        again or return later.
      </p>
      {error.digest ? (
        <p className="font-mono text-xs text-zinc-400">
          Reference: {error.digest}
        </p>
      ) : null}
      <button
        type="button"
        onClick={handleRetry}
        className="mt-2 rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
      >
        Try again
      </button>
    </div>
  );
}
