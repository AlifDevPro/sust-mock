import type { Channel, Locale } from "@/types/ticket";

export interface ExampleTicket {
  id: string;
  label: string;
  ticket_id: string;
  channel: Channel;
  locale: Locale;
  message: string;
}

export const EXAMPLE_TICKETS: ExampleTicket[] = [
  {
    id: "wrong-transfer",
    label: "Wrong Transfer",
    ticket_id: "T-001",
    channel: "app",
    locale: "en",
    message:
      "I sent 5000 taka to a wrong number this morning, please help me get it back",
  },
  {
    id: "payment-failed",
    label: "Payment Failed",
    ticket_id: "T-002",
    channel: "sms",
    locale: "en",
    message: "Payment failed but balance deducted from my account",
  },
  {
    id: "phishing",
    label: "Phishing Alert",
    ticket_id: "T-003",
    channel: "call_center",
    locale: "en",
    message: "Someone called asking my OTP and PIN, is this a scam?",
  },
  {
    id: "refund",
    label: "Refund Request",
    ticket_id: "T-004",
    channel: "merchant_portal",
    locale: "en",
    message: "Please refund my last transaction, I was charged twice",
  },
  {
    id: "other",
    label: "App Issue",
    ticket_id: "T-005",
    channel: "app",
    locale: "bn",
    message: "App crashed when opening the payments screen",
  },
];
