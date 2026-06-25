export const CASE_TYPES = [
  "wrong_transfer",
  "payment_failed",
  "refund_request",
  "phishing_or_social_engineering",
  "other",
] as const;

export const SEVERITIES = ["critical", "high", "medium", "low"] as const;

export const DEPARTMENTS = [
  "dispute_resolution",
  "payments_ops",
  "customer_support",
  "fraud_risk",
] as const;

export const CHANNELS = [
  "app",
  "sms",
  "call_center",
  "merchant_portal",
] as const;

export const LOCALES = ["en", "bn", "mixed"] as const;

export type CaseType = (typeof CASE_TYPES)[number];
export type Severity = (typeof SEVERITIES)[number];
export type Department = (typeof DEPARTMENTS)[number];
export type Channel = (typeof CHANNELS)[number];
export type Locale = (typeof LOCALES)[number];

export interface ClassificationResult {
  case_type: CaseType;
  severity: Severity;
  department: Department;
  agent_summary: string;
  human_review_required: boolean;
  confidence: number;
}

export interface SortTicketRequest {
  ticket_id: string;
  message: string;
  channel?: Channel;
  locale?: Locale;
}

export interface SortTicketResponse extends ClassificationResult {
  ticket_id: string;
}
