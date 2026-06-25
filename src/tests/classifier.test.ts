import { describe, expect, it } from "vitest";
import { classifyWithRules } from "@/lib/classifier/classifier";

describe("classifyWithRules", () => {
  it("classifies wrong_transfer as high severity", () => {
    const result = classifyWithRules("I sent 3000 to wrong number");
    expect(result.case_type).toBe("wrong_transfer");
    expect(result.severity).toBe("high");
    expect(result.department).toBe("dispute_resolution");
    expect(result.human_review_required).toBe(false);
    expect(result.confidence).toBeGreaterThanOrEqual(0.6);
    expect(result.confidence).toBeLessThanOrEqual(1);
  });

  it("classifies payment_failed as high severity", () => {
    const result = classifyWithRules("Payment failed but balance deducted");
    expect(result.case_type).toBe("payment_failed");
    expect(result.severity).toBe("high");
    expect(result.department).toBe("payments_ops");
    expect(result.human_review_required).toBe(false);
  });

  it("classifies phishing as critical severity", () => {
    const result = classifyWithRules("Someone called asking my OTP");
    expect(result.case_type).toBe("phishing_or_social_engineering");
    expect(result.severity).toBe("critical");
    expect(result.department).toBe("fraud_risk");
    expect(result.human_review_required).toBe(true);
  });

  it("classifies refund_request as low severity", () => {
    const result = classifyWithRules("Please refund my last transaction");
    expect(result.case_type).toBe("refund_request");
    expect(result.severity).toBe("low");
    expect(result.department).toBe("customer_support");
    expect(result.human_review_required).toBe(false);
  });

  it("classifies other cases as low severity", () => {
    const result = classifyWithRules("App crashed when opening");
    expect(result.case_type).toBe("other");
    expect(result.severity).toBe("low");
    expect(result.department).toBe("customer_support");
    expect(result.human_review_required).toBe(false);
    expect(result.confidence).toBeGreaterThanOrEqual(0.6);
    expect(result.confidence).toBeLessThanOrEqual(0.69);
  });

  it("elevates refund severity to medium for amounts over 10000", () => {
    const result = classifyWithRules(
      "Please refund 15000 taka from my last transaction"
    );
    expect(result.case_type).toBe("refund_request");
    expect(result.severity).toBe("medium");
  });
});
