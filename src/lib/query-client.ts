import {
  QueryClient,
  defaultShouldDehydrateQuery,
  isServer,
} from "@tanstack/react-query";

import { env } from "@/lib/env";

const FIVE_MINUTES = 5 * 60 * 1000;

/**
 * Factory for a fresh `QueryClient` with production defaults.
 *
 * - `staleTime` of 5 minutes avoids immediate refetches after hydration.
 * - Retries are disabled in development for faster, more predictable failures.
 * - `shouldDehydrateQuery` also serializes pending queries so RSC-prefetched
 *   promises can stream to the client.
 */
export function createQueryClient(): QueryClient {
  const isDevelopment = env.NEXT_PUBLIC_APP_ENV === "development";

  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: FIVE_MINUTES,
        retry: isDevelopment ? false : 3,
        refetchOnWindowFocus: !isDevelopment,
      },
      dehydrate: {
        shouldDehydrateQuery: (query) =>
          defaultShouldDehydrateQuery(query) ||
          query.state.status === "pending",
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

/**
 * Isomorphic `QueryClient` accessor.
 *
 * On the server a brand-new client is returned for every call so that cached
 * data can never leak across concurrent requests. In the browser a lazily
 * created singleton is reused for the lifetime of the document.
 */
export function getQueryClient(): QueryClient {
  if (isServer) {
    return createQueryClient();
  }

  browserQueryClient ??= createQueryClient();
  return browserQueryClient;
}
