"use client";

import { useQuery } from "@tanstack/react-query";

import { useUIStore } from "@/store/useUIStore";
import { welcomeStatusQueryOptions } from "@/app/welcome-status";

/** Renders a single infrastructure check row. */
function StatusRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-black/[.06] py-3 text-sm last:border-b-0 dark:border-white/[.08]">
      <span className="text-zinc-500 dark:text-zinc-400">{label}</span>
      <span className="font-mono font-medium text-zinc-900 dark:text-zinc-50">
        {value}
      </span>
    </div>
  );
}

/**
 * Client-side verification panel. Consumes the prefetched query (proving
 * TanStack Query hydration) and the Zustand store (proving global client state),
 * without triggering a refetch on mount.
 */
export function WelcomePanel() {
  const { data } = useQuery(welcomeStatusQueryOptions);
  const theme = useUIStore((state) => state.theme);
  const toggleTheme = useUIStore((state) => state.toggleTheme);

  return (
    <div className="w-full max-w-md rounded-2xl border border-black/[.08] bg-white p-6 shadow-sm dark:border-white/[.12] dark:bg-zinc-950">
      <h1 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        Infrastructure ready
      </h1>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Baseline checks for the enterprise template.
      </p>

      <div className="mt-5">
        <StatusRow label="Environment validated" value={data?.appEnv ?? "—"} />
        <StatusRow label="API base URL" value={data?.apiUrl ?? "—"} />
        <StatusRow
          label="TanStack Query hydrated"
          value={data ? "yes" : "no"}
        />
        <StatusRow label="Zustand theme" value={theme} />
      </div>

      <button
        type="button"
        onClick={toggleTheme}
        className="mt-5 w-full rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
      >
        Toggle theme (Zustand)
      </button>
    </div>
  );
}
