import { describe, expect, it } from "vitest";
import {
  classificationSchema,
  parseSortTicketRequest,
} from "@/lib/validators/ticket";

describe("ticket validators", () => {
  it("parses valid sort ticket requests with defaults", () => {
    const result = parseSortTicketRequest({
      ticket_id: "T-001",
      message: "Help me with my payment",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.channel).toBe("app");
      expect(result.data.locale).toBe("en");
    }
  });

  it("returns 400 for invalid body", () => {
    const result = parseSortTicketRequest("not-an-object");
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.status).toBe(400);
    }
  });

  it("returns 400 for missing required fields", () => {
    const result = parseSortTicketRequest({ ticket_id: "T-001" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.status).toBe(400);
    }
  });

  it("returns 422 for invalid enum values", () => {
    const result = parseSortTicketRequest({
      ticket_id: "T-001",
      message: "Hello",
      channel: "email",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.status).toBe(422);
    }
  });

  it("enforces confidence bounds in classification schema", () => {
    const valid = classificationSchema.safeParse({
      case_type: "other",
      severity: "low",
      department: "customer_support",
      agent_summary: "General support request.",
      human_review_required: false,
      confidence: 0.75,
    });
    expect(valid.success).toBe(true);

    const invalid = classificationSchema.safeParse({
      case_type: "other",
      severity: "low",
      department: "customer_support",
      agent_summary: "General support request.",
      human_review_required: false,
      confidence: 1.5,
    });
    expect(invalid.success).toBe(false);
  });
});
