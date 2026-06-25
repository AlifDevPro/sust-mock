import type { CaseType, Severity } from "@/types/ticket";
import { extractAmount } from "./keywords";

const CRITICAL_KEYWORDS = [
  "otp",
  "pin",
  "password",
  "phishing",
  "scam",
  "fraud",
];

const HIGH_KEYWORDS = [
  "wrong transfer",
  "wrong number",
  "wrong recipient",
  "sent to wrong",
  "money lost",
  "unauthorized transaction",
  "balance deducted",
  "money deducted",
  "payment failed",
  "transaction failed",
];

const CASE_DEFAULT_SEVERITY: Record<CaseType, Severity> = {
  wrong_transfer: "high",
  payment_failed: "high",
  refund_request: "low",
  phishing_or_social_engineering: "critical",
  other: "low",
};

const SEVERITY_RANK: Record<Severity, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

function maxSeverity(a: Severity, b: Severity): Severity {
  return SEVERITY_RANK[a] >= SEVERITY_RANK[b] ? a : b;
}

function containsKeyword(message: string, keywords: string[]): boolean {
  const normalized = message.toLowerCase();
  return keywords.some((keyword) => normalized.includes(keyword));
}

export function determineSeverity(
  message: string,
  caseType: CaseType
): Severity {
  let severity = CASE_DEFAULT_SEVERITY[caseType];

  if (containsKeyword(message, CRITICAL_KEYWORDS)) {
    severity = maxSeverity(severity, "critical");
  }

  if (containsKeyword(message, HIGH_KEYWORDS)) {
    severity = maxSeverity(severity, "high");
  }

  if (caseType === "refund_request") {
    const amount = extractAmount(message);
    if (amount !== null && amount > 10000) {
      severity = maxSeverity(severity, "medium");
    }
  }

  return severity;
}
