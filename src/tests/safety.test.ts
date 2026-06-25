import { describe, expect, it } from "vitest";
import {
  isSummaryUnsafe,
  sanitizeClassification,
  sanitizeSummary,
} from "@/lib/classifier/safety";

describe("safety sanitizer", () => {
  it("detects unsafe summaries requesting OTP", () => {
    expect(isSummaryUnsafe("Please provide your OTP to verify")).toBe(true);
  });

  it("allows safe summaries", () => {
    expect(
      isSummaryUnsafe(
        "Customer reports sending funds to an incorrect recipient and requests recovery assistance."
      )
    ).toBe(false);
  });

  it("replaces unsafe summaries with safe templates", () => {
    const safe = sanitizeSummary(
      "Please share your PIN and password immediately.",
      "phishing_or_social_engineering"
    );
    expect(safe).toBe(
      "Customer reports suspicious attempts to obtain sensitive account credentials."
    );
    expect(isSummaryUnsafe(safe)).toBe(false);
  });

  it("sanitizes full classification results", () => {
    const result = sanitizeClassification({
      case_type: "wrong_transfer",
      severity: "high",
      department: "dispute_resolution",
      agent_summary: "Ask customer for their CVV to process refund.",
      human_review_required: false,
      confidence: 0.9,
    });

    expect(result.agent_summary).toBe(
      "Customer reports sending funds to an incorrect recipient and requests recovery assistance."
    );
  });
});
