"use client";

import { useState } from "react";
import { ResultCard } from "@/components/result-card";
import { TicketForm } from "@/components/ticket-form";
import type { SortTicketResponse } from "@/types/ticket";

export default function AnalyzerPage() {
  const [result, setResult] = useState<SortTicketResponse | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Ticket Analyzer</h1>
        <p className="mt-2 text-muted-foreground">
          Classify customer support tickets in real time using Groq AI with automatic rule-based fallback.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <TicketForm
          onResult={setResult}
          onLoadingChange={setLoading}
          result={result}
        />
        <ResultCard result={result} loading={loading} />
      </div>
    </div>
  );
}
