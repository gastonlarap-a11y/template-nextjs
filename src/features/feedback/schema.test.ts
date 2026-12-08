import { describe, expect, it } from "vitest";

import { feedbackSchema } from "./schema";

describe("feedbackSchema", () => {
  it("accepts a valid payload and trims the message", () => {
    const result = feedbackSchema.safeParse({
      email: "ada@example.com",
      message: "  This template is looking great!  ",
    });

    expect(result.success).toBe(true);
    expect(result.data?.message).toBe("This template is looking great!");
  });

  it("rejects an invalid email", () => {
    const result = feedbackSchema.safeParse({
      email: "not-an-email",
      message: "This message is long enough.",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a message shorter than 10 characters", () => {
    const result = feedbackSchema.safeParse({
      email: "ada@example.com",
      message: "Too short",
    });

    expect(result.success).toBe(false);
  });
});
