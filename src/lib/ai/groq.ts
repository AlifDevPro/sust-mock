import Groq from "groq-sdk";
import { parseClassification } from "@/lib/validators/ticket";
import type { ClassificationResult } from "@/types/ticket";

const MODELS = [
  "llama-3.3-70b-versatile",
  "openai/gpt-oss-120b",
  "llama-3.1-8b-instant",
] as const;

const SYSTEM_PROMPT = `You are a fintech customer support ticket classifier. Analyze the customer message and return ONLY valid JSON with no markdown, no explanations, and no extra text.

Use exactly these enum values:
- case_type: wrong_transfer | payment_failed | refund_request | phishing_or_social_engineering | other
- severity: critical | high | medium | low
- department: dispute_resolution | payments_ops | customer_support | fraud_risk
- human_review_required: true when severity is critical OR case_type is phishing_or_social_engineering, otherwise false
- confidence: number between 0.0 and 1.0

Classification rules:
- wrong_transfer: wrong number, wrong recipient, accidental transfer → department dispute_resolution, default severity high
- payment_failed: payment/transaction failed, balance deducted → department payments_ops, default severity high
- refund_request: refund, return money → department customer_support, default severity low (medium if amount > 10000 BDT)
- phishing_or_social_engineering: otp, pin, password, scam, fraud → department fraud_risk, severity critical
- other: general issues → department customer_support, severity low

Never include OTP, PIN, password, full card numbers, or CVV in agent_summary. Write professional third-person summaries.

Response format:
{"case_type":"...","severity":"...","department":"...","agent_summary":"...","human_review_required":true,"confidence":0.91}`;

function getClient(): Groq | null {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new Groq({ apiKey });
}

function stripMarkdownFences(text: string): string {
  const trimmed = text.trim();
  const fenceMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  return fenceMatch ? fenceMatch[1].trim() : trimmed;
}

function normalizeClassification(
  data: ClassificationResult
): ClassificationResult {
  const humanReviewRequired =
    data.severity === "critical" ||
    data.case_type === "phishing_or_social_engineering";

  return {
    ...data,
    human_review_required: humanReviewRequired,
    confidence: Math.min(1, Math.max(0, data.confidence)),
  };
}

async function classifyWithModel(
  client: Groq,
  model: string,
  message: string
): Promise<ClassificationResult | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const completion = await client.chat.completions.create(
      {
        model,
        temperature: 0.1,
        max_tokens: 512,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `Classify this customer support ticket message:\n\n${message}`,
          },
        ],
        response_format: { type: "json_object" },
      },
      { signal: controller.signal }
    );

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return null;
    }

    const parsed = JSON.parse(stripMarkdownFences(content));
    const validated = parseClassification(parsed);
    if (!validated) {
      return null;
    }

    return normalizeClassification(validated);
  } finally {
    clearTimeout(timeout);
  }
}

export async function classifyWithGroq(
  message: string
): Promise<ClassificationResult | null> {
  const client = getClient();
  if (!client) {
    return null;
  }

  for (const model of MODELS) {
    try {
      const result = await classifyWithModel(client, model, message);
      if (result) {
        return result;
      }
    } catch {
      continue;
    }
  }

  return null;
}
