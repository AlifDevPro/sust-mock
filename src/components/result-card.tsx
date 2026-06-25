"use client";

import { AlertTriangle, Inbox } from "lucide-react";
import { motion } from "framer-motion";
import { ConfidenceMeter } from "@/components/confidence-meter";
import { JsonViewer } from "@/components/json-viewer";
import type { SortTicketResponse } from "@/types/ticket";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface ResultCardProps {
  result: SortTicketResponse | null;
  loading: boolean;
}

const severityVariant: Record<
  string,
  "default" | "secondary" | "destructive" | "outline"
> = {
  critical: "destructive",
  high: "destructive",
  medium: "secondary",
  low: "outline",
};

function formatLabel(value: string): string {
  return value.replace(/_/g, " ");
}

export function ResultCard({ result, loading }: ResultCardProps) {
  if (loading) {
    return (
      <Card className="border-border/60 shadow-sm">
        <CardHeader>
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-32" />
          </div>
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-40 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!result) {
    return (
      <Card className="border-dashed border-border/60 shadow-sm">
        <CardContent className="flex min-h-[420px] flex-col items-center justify-center gap-3 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <Inbox className="h-6 w-6 text-muted-foreground" />
          </div>
          <div>
            <p className="font-medium">No results yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Submit a ticket message to see classification results.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Card className="border-border/60 shadow-sm">
        <CardHeader>
          <CardTitle>Classification Results</CardTitle>
          <CardDescription>
            Ticket {result.ticket_id} analyzed and routed automatically.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="capitalize">
              {formatLabel(result.case_type)}
            </Badge>
            <Badge
              variant={severityVariant[result.severity] ?? "outline"}
              className="capitalize"
            >
              {result.severity}
            </Badge>
            <Badge variant="outline" className="capitalize">
              {formatLabel(result.department)}
            </Badge>
          </div>

          <ConfidenceMeter confidence={result.confidence} />

          {result.human_review_required && (
            <div
              className="flex items-start gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm"
              role="alert"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <div>
                <p className="font-medium text-amber-600 dark:text-amber-400">
                  Human review required
                </p>
                <p className="mt-1 text-muted-foreground">
                  This ticket has been flagged for manual review due to severity or fraud risk.
                </p>
              </div>
            </div>
          )}

          <div className="space-y-2">
            <p className="text-sm font-medium">Agent Summary</p>
            <p className="rounded-lg border bg-muted/30 p-4 text-sm leading-relaxed text-muted-foreground">
              {result.agent_summary}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium">JSON Response</p>
            <JsonViewer data={result} />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
