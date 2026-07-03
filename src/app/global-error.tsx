"use client";

import { useEffect } from "react";

/**
 * Root error boundary. Catches failures thrown by the root layout and the
 * provider tree — scenarios that the per-segment `error.tsx` cannot reach.
 *
 * It replaces the root layout when active, so it must render its own `<html>`
 * and `<body>`. `metadata`/`generateMetadata` exports are not supported here.
 */
export default function GlobalError({
  error,
  reset,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  reset: () => void;
  unstable_retry?: () => void;
}) {
  useEffect(() => {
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
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white p-8 text-center text-zinc-900 antialiased">
        <h2 className="text-xl font-semibold tracking-tight">
          Application error
        </h2>
        <p className="max-w-md text-sm text-zinc-500">
          A critical error prevented the app from loading. Please try again.
        </p>
        {error.digest ? (
          <p className="font-mono text-xs text-zinc-400">
            Reference: {error.digest}
          </p>
        ) : null}
        <button
          type="button"
          onClick={handleRetry}
          className="mt-2 rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
