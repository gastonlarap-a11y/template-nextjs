import { z } from "zod";

/**
 * Runtime-validated environment configuration.
 *
 * Only `NEXT_PUBLIC_*` variables are declared here so the schema is safe to
 * import from both Server and Client Components. Next.js statically inlines
 * `NEXT_PUBLIC_*` references at build time, so every variable MUST be accessed
 * explicitly (no dynamic key access) for the client bundle to receive a value.
 */
const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.url({
    error: "NEXT_PUBLIC_API_URL must be a valid absolute URL.",
  }),
  NEXT_PUBLIC_APP_ENV: z.enum(["development", "staging", "production"], {
    error:
      "NEXT_PUBLIC_APP_ENV must be one of: development, staging, production.",
  }),
});

export type Env = z.infer<typeof envSchema>;

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
});

if (!parsed.success) {
  // Fail fast and loud: a misconfigured environment must never reach runtime.
  throw new Error(
    `Invalid environment variables:\n${z.prettifyError(parsed.error)}`,
  );
}

/** Validated, strongly typed, read-only environment configuration. */
export const env: Readonly<Env> = Object.freeze(parsed.data);
