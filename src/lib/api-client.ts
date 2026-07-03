import { env } from "@/lib/env";

/**
 * Normalized application error. Captures both HTTP failures (non-2xx responses)
 * and network/transport failures so callers can branch on a single error type.
 *
 * A `status` of `0` denotes a transport-level failure (the request never
 * produced an HTTP response — e.g. DNS, TLS, offline, or an aborted request).
 */
export class AppError extends Error {
  readonly status: number;
  readonly details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = "AppError";
    this.status = status;
    this.details = details;
    // Restore the prototype chain when targeting older runtimes.
    Object.setPrototypeOf(this, AppError.prototype);
  }

  /** True when the request never produced an HTTP response. */
  get isNetworkError(): boolean {
    return this.status === 0;
  }
}

/** Per-request options. Extends `fetch` init but accepts a typed JSON body. */
export interface RequestOptions extends Omit<RequestInit, "body"> {
  /** Serialized to JSON automatically when present. */
  body?: unknown;
}

/**
 * Minimal, strongly typed HTTP client built natively on `fetch`.
 *
 * The base URL is injected from the validated environment, JSON headers are
 * applied by default, and every failure path is funneled through `AppError`.
 */
class ApiClient {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    // Strip a single trailing slash so path joining stays predictable.
    this.baseUrl = baseUrl.replace(/\/+$/, "");
  }

  async request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const { body, headers, ...rest } = options;
    const url = `${this.baseUrl}/${path.replace(/^\/+/, "")}`;

    let response: Response;
    try {
      response = await fetch(url, {
        ...rest,
        headers: {
          "Content-Type": "application/json",
          ...headers,
        },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    } catch (cause) {
      // Transport-level failure: no HTTP response was produced.
      throw new AppError(
        cause instanceof Error ? cause.message : "Network request failed",
        0,
        cause,
      );
    }

    if (!response.ok) {
      const details = await this.safeParseBody(response);
      throw new AppError(
        `Request to ${path} failed with status ${response.status}`,
        response.status,
        details,
      );
    }

    // 204 No Content and empty bodies resolve to `undefined`.
    if (response.status === 204) {
      return undefined as T;
    }

    return (await this.safeParseBody(response)) as T;
  }

  get<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(path, { ...options, method: "GET" });
  }

  post<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(path, { ...options, method: "POST", body });
  }

  put<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(path, { ...options, method: "PUT", body });
  }

  patch<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(path, { ...options, method: "PATCH", body });
  }

  delete<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(path, { ...options, method: "DELETE" });
  }

  /** Best-effort body parser that never throws on malformed payloads. */
  private async safeParseBody(response: Response): Promise<unknown> {
    const text = await response.text();
    if (!text) {
      return undefined;
    }
    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  }
}

/** Shared HTTP client instance, configured from the validated environment. */
export const apiClient = new ApiClient(env.NEXT_PUBLIC_API_URL);
