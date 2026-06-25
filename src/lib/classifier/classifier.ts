import type { ClassificationResult } from "@/types/ticket";
import { classifyWithGroq } from "@/lib/ai/groq";
import { calculateConfidence } from "./confidence";
import { getDepartment } from "./department";
import { detectCaseType } from "./keywords";
import { sanitizeClassification } from "./safety";
import { determineSeverity } from "./severity";
import { generateSummary } from "./summary";

function requiresHumanReview(
  caseType: ClassificationResult["case_type"],
  severity: ClassificationResult["severity"]
): boolean {
  return severity === "critical" || caseType === "phishing_or_social_engineering";
}

export function classifyWithRules(message: string): ClassificationResult {
  const { case_type, matchCount } = detectCaseType(message);
  const severity = determineSeverity(message, case_type);
  const department = getDepartment(case_type);
  const confidence = calculateConfidence(case_type, matchCount);

  return {
    case_type,
    severity,
    department,
    agent_summary: generateSummary(case_type),
    human_review_required: requiresHumanReview(case_type, severity),
    confidence,
  };
}

export async function classifyTicket(
  message: string
): Promise<ClassificationResult> {
  let result: ClassificationResult;

  try {
    const aiResult = await classifyWithGroq(message);
    result = aiResult ?? classifyWithRules(message);
  } catch {
    result = classifyWithRules(message);
  }

  return sanitizeClassification(result);
}
