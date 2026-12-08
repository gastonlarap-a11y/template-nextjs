import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";

import { API_URL } from "@/test/msw/handlers";
import { server } from "@/test/msw/server";

import { AppError, apiClient } from "./api-client";

describe("apiClient", () => {
  it("returns the parsed JSON body on success", async () => {
    server.use(
      http.get(`${API_URL}/items/1`, () =>
        HttpResponse.json({ id: 1, name: "Widget" }),
      ),
    );

    await expect(apiClient.get("/items/1")).resolves.toEqual({
      id: 1,
      name: "Widget",
    });
  });

  it("serializes the body and sends JSON headers on POST", async () => {
    let received: unknown;
    let contentType: string | null = null;
    server.use(
      http.post(`${API_URL}/items`, async ({ request }) => {
        contentType = request.headers.get("content-type");
        received = await request.json();
        return HttpResponse.json({ ok: true }, { status: 201 });
      }),
    );

    await apiClient.post("/items", { name: "Widget" });

    expect(received).toEqual({ name: "Widget" });
    expect(contentType).toBe("application/json");
  });

  it("throws AppError with status and details on a non-2xx response", async () => {
    server.use(
      http.get(`${API_URL}/items/404`, () =>
        HttpResponse.json({ message: "Not found" }, { status: 404 }),
      ),
    );

    const error = await apiClient.get("/items/404").catch((e: unknown) => e);

    expect(error).toBeInstanceOf(AppError);
    const appError = error as AppError;
    expect(appError.status).toBe(404);
    expect(appError.details).toEqual({ message: "Not found" });
    expect(appError.isNetworkError).toBe(false);
  });

  it("throws AppError with status 0 on a transport failure", async () => {
    server.use(http.get(`${API_URL}/offline`, () => HttpResponse.error()));

    const error = await apiClient.get("/offline").catch((e: unknown) => e);

    expect(error).toBeInstanceOf(AppError);
    expect((error as AppError).isNetworkError).toBe(true);
  });

  it("resolves to undefined on 204 No Content", async () => {
    server.use(
      http.delete(
        `${API_URL}/items/1`,
        () => new HttpResponse(null, { status: 204 }),
      ),
    );

    await expect(apiClient.delete("/items/1")).resolves.toBeUndefined();
  });
});
