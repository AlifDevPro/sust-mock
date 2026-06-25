import type { CaseType } from "@/types/ticket";

export type MatchStrength = "strong" | "moderate" | "weak" | "fallback";

export function getMatchStrength(
  caseType: CaseType,
  matchCount: number
): MatchStrength {
  if (caseType === "other") {
    return "fallback";
  }

  if (matchCount >= 2) {
    return "strong";
  }

  if (matchCount === 1) {
    return "moderate";
  }

  return "weak";
}

export function calculateConfidence(
  caseType: CaseType,
  matchCount: number
): number {
  const strength = getMatchStrength(caseType, matchCount);

  switch (strength) {
    case "strong":
      return clamp(0.9 + Math.min(matchCount - 1, 3) * 0.02, 0.9, 0.99);
    case "moderate":
      return 0.85;
    case "weak":
      return 0.75;
    case "fallback":
    default:
      return 0.65;
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
