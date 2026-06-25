import { afterEach, describe, expect, it } from "vitest";
import { checkRateLimit, resetRateLimitStore } from "@/lib/utils/rate-limit";

describe("rate limiter", () => {
  afterEach(() => {
    resetRateLimitStore();
  });

  it("allows up to 20 requests per minute", () => {
    for (let i = 0; i < 20; i++) {
      const result = checkRateLimit("test-ip");
      expect(result.allowed).toBe(true);
    }
  });

  it("blocks the 21st request", () => {
    for (let i = 0; i < 20; i++) {
      checkRateLimit("test-ip");
    }

    const blocked = checkRateLimit("test-ip");
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
  });
});
