import { NextResponse } from "next/server";
import { classifyTicket } from "@/lib/classifier/classifier";
import {
  parseSortTicketRequest,
  sortTicketResponseSchema,
} from "@/lib/validators/ticket";
import { checkRateLimit, getClientIp } from "@/lib/utils/rate-limit";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const rateLimit = checkRateLimit(ip);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        {
          status: 429,
          headers: {
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": String(rateLimit.resetAt),
          },
        }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const parsed = parseSortTicketRequest(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error },
        { status: parsed.status }
      );
    }

    const classification = await classifyTicket(parsed.data.message);

    const response = {
      ticket_id: parsed.data.ticket_id,
      ...classification,
    };

    const validated = sortTicketResponseSchema.safeParse(response);
    if (!validated.success) {
      return NextResponse.json(
        { error: "Internal classification error" },
        { status: 500 }
      );
    }

    return NextResponse.json(validated.data, {
      headers: {
        "X-RateLimit-Remaining": String(rateLimit.remaining),
        "X-RateLimit-Reset": String(rateLimit.resetAt),
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
