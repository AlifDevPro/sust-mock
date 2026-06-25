import { z } from "zod";
import {
  CASE_TYPES,
  CHANNELS,
  DEPARTMENTS,
  LOCALES,
  SEVERITIES,
} from "@/types/ticket";

export const sortTicketRequestSchema = z.object({
  ticket_id: z.string().min(1, "ticket_id is required"),
  message: z.string().min(1, "message is required"),
  channel: z.enum(CHANNELS).optional().default("app"),
  locale: z.enum(LOCALES).optional().default("en"),
});

export const classificationSchema = z.object({
  case_type: z.enum(CASE_TYPES),
  severity: z.enum(SEVERITIES),
  department: z.enum(DEPARTMENTS),
  agent_summary: z.string().min(1),
  human_review_required: z.boolean(),
  confidence: z.number().min(0).max(1),
});

export const sortTicketResponseSchema = classificationSchema.extend({
  ticket_id: z.string().min(1),
});

export type SortTicketRequestInput = z.input<typeof sortTicketRequestSchema>;
export type SortTicketRequestParsed = z.output<typeof sortTicketRequestSchema>;

export function parseSortTicketRequest(
  body: unknown
):
  | { success: true; data: SortTicketRequestParsed }
  | { success: false; status: 400 | 422; error: string } {
  if (body === null || typeof body !== "object") {
    return { success: false, status: 400, error: "Invalid JSON body" };
  }

  const record = body as Record<string, unknown>;
  if (!record.ticket_id || !record.message) {
    return {
      success: false,
      status: 400,
      error: "ticket_id and message are required",
    };
  }

  const result = sortTicketRequestSchema.safeParse(body);
  if (!result.success) {
    return {
      success: false,
      status: 422,
      error: result.error.issues.map((i) => i.message).join("; "),
    };
  }

  return { success: true, data: result.data };
}

export function parseClassification(
  data: unknown
): z.infer<typeof classificationSchema> | null {
  const result = classificationSchema.safeParse(data);
  return result.success ? result.data : null;
}
