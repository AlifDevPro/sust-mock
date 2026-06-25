import type { CaseType, ClassificationResult } from "@/types/ticket";
import { generateSummary } from "./summary";

const UNSAFE_PATTERNS = [
  /\botp\b/i,
  /\bpin\b/i,
  /\bpassword\b/i,
  /\bfull\s+card\s+number\b/i,
  /\bcvv\b/i,
  /\b\d{13,19}\b/,
  /provide\s+(your|the)\s+(otp|pin|password)/i,
  /share\s+(your|the)\s+(otp|pin|password)/i,
  /send\s+(your|the)\s+(otp|pin|password)/i,
];

export function isSummaryUnsafe(summary: string): boolean {
  return UNSAFE_PATTERNS.some((pattern) => pattern.test(summary));
}

export function sanitizeSummary(
  summary: string,
  caseType: CaseType
): string {
  if (!isSummaryUnsafe(summary)) {
    return summary;
  }
  return generateSummary(caseType);
}

export function sanitizeClassification(
  result: ClassificationResult
): ClassificationResult {
  return {
    ...result,
    agent_summary: sanitizeSummary(result.agent_summary, result.case_type),
  };
}
