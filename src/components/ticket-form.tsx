"use client";

import { useState } from "react";
import { Download, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { EXAMPLE_TICKETS } from "@/components/example-tickets";
import type { Channel, Locale, SortTicketResponse } from "@/types/ticket";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface TicketFormProps {
  onResult: (result: SortTicketResponse | null) => void;
  onLoadingChange: (loading: boolean) => void;
  result: SortTicketResponse | null;
}

export function TicketForm({ onResult, onLoadingChange, result }: TicketFormProps) {
  const [ticketId, setTicketId] = useState("T-001");
  const [channel, setChannel] = useState<Channel>("app");
  const [locale, setLocale] = useState<Locale>("en");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function analyzeTicket() {
    if (!message.trim()) {
      toast.error("Please enter a ticket message");
      return;
    }

    setLoading(true);
    onLoadingChange(true);

    try {
      const response = await fetch("/api/sort-ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticket_id: ticketId,
          channel,
          locale,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error ?? "Failed to classify ticket");
        onResult(null);
        return;
      }

      onResult(data as SortTicketResponse);
      toast.success("Ticket classified successfully");
    } catch {
      toast.error("Network error. Please try again.");
      onResult(null);
    } finally {
      setLoading(false);
      onLoadingChange(false);
    }
  }

  function loadExample() {
    const example =
      EXAMPLE_TICKETS[Math.floor(Math.random() * EXAMPLE_TICKETS.length)];
    setTicketId(example.ticket_id);
    setChannel(example.channel);
    setLocale(example.locale);
    setMessage(example.message);
    toast.info(`Loaded example: ${example.label}`);
  }

  function downloadJson() {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${result.ticket_id}-classification.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    toast.success("JSON downloaded");
  }

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle>Ticket Input</CardTitle>
        <CardDescription>
          Submit a customer message for AI-powered classification with rule-based fallback.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="ticket_id">Ticket ID</Label>
          <Input
            id="ticket_id"
            value={ticketId}
            onChange={(e) => setTicketId(e.target.value)}
            placeholder="T-001"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="channel">Channel</Label>
            <Select value={channel} onValueChange={(v) => setChannel(v as Channel)}>
              <SelectTrigger id="channel" className="w-full">
                <SelectValue placeholder="Select channel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="app">app</SelectItem>
                <SelectItem value="sms">sms</SelectItem>
                <SelectItem value="call_center">call_center</SelectItem>
                <SelectItem value="merchant_portal">merchant_portal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="locale">Locale</Label>
            <Select value={locale} onValueChange={(v) => setLocale(v as Locale)}>
              <SelectTrigger id="locale" className="w-full">
                <SelectValue placeholder="Select locale" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">en</SelectItem>
                <SelectItem value="bn">bn</SelectItem>
                <SelectItem value="mixed">mixed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe the customer's issue..."
            rows={6}
            className="resize-none"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <Button onClick={analyzeTicket} disabled={loading} className="gap-2">
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            Analyze Ticket
          </Button>
          <Button type="button" variant="outline" onClick={loadExample}>
            Load Example
          </Button>
          {result && (
            <Button
              type="button"
              variant="secondary"
              onClick={downloadJson}
              className="gap-2"
            >
              <Download className="h-4 w-4" />
              Download JSON
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
