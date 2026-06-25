import type { CaseType } from "@/types/ticket";

export interface CaseKeywordRule {
  case_type: CaseType;
  keywords: string[];
}

export const CASE_KEYWORD_RULES: CaseKeywordRule[] = [
  {
    case_type: "phishing_or_social_engineering",
    keywords: [
      "otp",
      "pin",
      "password",
      "verification code",
      "suspicious call",
      "scam",
      "fraud",
      "social engineering",
    ],
  },
  {
    case_type: "wrong_transfer",
    keywords: [
      "wrong number",
      "wrong recipient",
      "sent to wrong",
      "accidental transfer",
      "transferred to wrong account",
      "transferred to wrong person",
    ],
  },
  {
    case_type: "payment_failed",
    keywords: [
      "payment failed",
      "transaction failed",
      "money deducted",
      "balance deducted",
      "payment stuck",
      "processing failed",
    ],
  },
  {
    case_type: "refund_request",
    keywords: [
      "refund",
      "refund request",
      "return money",
      "reverse transaction",
      "money back",
    ],
  },
];

export interface KeywordMatchResult {
  case_type: CaseType;
  matchedKeywords: string[];
  matchCount: number;
}

export function detectCaseType(message: string): KeywordMatchResult {
  const normalized = message.toLowerCase();

  for (const rule of CASE_KEYWORD_RULES) {
    const matchedKeywords = rule.keywords.filter((keyword) =>
      normalized.includes(keyword.toLowerCase())
    );

    if (matchedKeywords.length > 0) {
      return {
        case_type: rule.case_type,
        matchedKeywords,
        matchCount: matchedKeywords.length,
      };
    }
  }

  return {
    case_type: "other",
    matchedKeywords: [],
    matchCount: 0,
  };
}

export function extractAmount(message: string): number | null {
  const patterns = [
    /(\d[\d,]*)\s*(?:taka|bdt|tk)\b/gi,
    /\b(?:taka|bdt|tk)\s*(\d[\d,]*)/gi,
    /\b(\d[\d,]{3,})\b/g,
  ];

  let maxAmount = 0;

  for (const pattern of patterns) {
    const matches = message.matchAll(pattern);
    for (const match of matches) {
      const raw = match[1] ?? match[0];
      const amount = Number.parseInt(raw.replace(/,/g, ""), 10);
      if (!Number.isNaN(amount) && amount > maxAmount) {
        maxAmount = amount;
      }
    }
  }

  return maxAmount > 0 ? maxAmount : null;
}
