import { http, HttpResponse } from "msw";

/** Must match `NEXT_PUBLIC_API_URL` injected in `vitest.config.mts`. */
export const API_URL = "http://localhost:4000";

/**
 * Global request handlers shared by every test. Override per test with
 * `server.use(...)` — overrides are reset automatically after each test.
 */
export const handlers = [
  http.get(`${API_URL}/health`, () => HttpResponse.json({ status: "ok" })),
];
