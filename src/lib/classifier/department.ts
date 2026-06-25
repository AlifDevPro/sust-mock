import type { CaseType, Department } from "@/types/ticket";

const DEPARTMENT_MAP: Record<CaseType, Department> = {
  wrong_transfer: "dispute_resolution",
  payment_failed: "payments_ops",
  refund_request: "customer_support",
  phishing_or_social_engineering: "fraud_risk",
  other: "customer_support",
};

export function getDepartment(caseType: CaseType): Department {
  return DEPARTMENT_MAP[caseType];
}
