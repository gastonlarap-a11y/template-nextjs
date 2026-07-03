"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState, type ReactNode } from "react";

import { env } from "@/lib/env";
import { getQueryClient } from "@/lib/query-client";

const isDevelopment = env.NEXT_PUBLIC_APP_ENV === "development";

/**
 * Client-side application providers.
 *
 * `getQueryClient()` is invoked through `useState`'s lazy initializer so the
 * same client instance survives re-renders. On the server this yields a fresh
 * per-request client; in the browser it returns the shared singleton.
 */
export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => getQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {isDevelopment ? <ReactQueryDevtools initialIsOpen={false} /> : null}
    </QueryClientProvider>
  );
}
