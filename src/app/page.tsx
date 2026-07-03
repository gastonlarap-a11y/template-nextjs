import { HydrationBoundary, dehydrate } from "@tanstack/react-query";

import { getQueryClient } from "@/lib/query-client";
import { WelcomePanel } from "@/app/welcome-panel";
import { welcomeStatusQueryOptions } from "@/app/welcome-status";

/**
 * Server Component entry point. Prefetches the welcome status on the server with
 * a per-request `QueryClient`, then streams the dehydrated cache to the client
 * via `HydrationBoundary` so `WelcomePanel` renders instantly without refetching.
 */
export default async function Home() {
  const queryClient = getQueryClient();
  await queryClient.prefetchQuery(welcomeStatusQueryOptions);

  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 p-8 dark:bg-black">
      <HydrationBoundary state={dehydrate(queryClient)}>
        <WelcomePanel />
      </HydrationBoundary>
    </main>
  );
}
