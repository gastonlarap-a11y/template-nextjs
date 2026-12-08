import { describe, expect, it } from "vitest";

import { cn } from "./utils";

describe("cn", () => {
  it("merges conditional class names", () => {
    expect(cn("px-2", { hidden: false, block: true })).toBe("px-2 block");
  });

  it("resolves conflicting tailwind utilities keeping the last one", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });
});
