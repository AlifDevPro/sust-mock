import type { CaseType } from "@/types/ticket";

const SUMMARY_TEMPLATES: Record<CaseType, string> = {
  wrong_transfer:
    "Customer reports sending funds to an incorrect recipient and requests recovery assistance.",
  payment_failed:
    "Customer reports a failed payment while account funds may have been deducted.",
  refund_request: "Customer requests a refund for a recent transaction.",
  phishing_or_social_engineering:
    "Customer reports suspicious attempts to obtain sensitive account credentials.",
  other: "Customer submitted a general support request requiring standard assistance.",
};

export function generateSummary(caseType: CaseType): string {
  return SUMMARY_TEMPLATES[caseType];
}
