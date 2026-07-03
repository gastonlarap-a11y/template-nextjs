import { queryOptions } from "@tanstack/react-query";

import { env } from "@/lib/env";

export interface WelcomeStatus {
  appEnv: string;
  apiUrl: string;
  hydratedAt: string;
}

/**
 * Simulated data source for the hydration demo. In a real feature this would
 * call `apiClient`; here it returns derived environment data after a short
 * delay so the prefetch/dehydrate/hydrate cycle is observable.
 */
async function fetchWelcomeStatus(): Promise<WelcomeStatus> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return {
    appEnv: env.NEXT_PUBLIC_APP_ENV,
    apiUrl: env.NEXT_PUBLIC_API_URL,
    hydratedAt: new Date().toISOString(),
  };
}

/**
 * Shared query definition. Using a single `queryOptions` object on both the
 * server prefetch and the client `useQuery` guarantees an identical query key
 * and function, so the client hydrates without an extra network round-trip.
 */
export const welcomeStatusQueryOptions = queryOptions({
  queryKey: ["welcome-status"] as const,
  queryFn: fetchWelcomeStatus,
});
