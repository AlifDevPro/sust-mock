"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface ConfidenceMeterProps {
  confidence: number;
}

function getConfidenceLabel(confidence: number): string {
  if (confidence >= 0.9) return "Strong match";
  if (confidence >= 0.8) return "Moderate match";
  if (confidence >= 0.7) return "Weak match";
  return "Fallback";
}

function getConfidenceColor(confidence: number): string {
  if (confidence >= 0.9) return "bg-emerald-500";
  if (confidence >= 0.8) return "bg-sky-500";
  if (confidence >= 0.7) return "bg-amber-500";
  return "bg-orange-500";
}

export function ConfidenceMeter({ confidence }: ConfidenceMeterProps) {
  const [width, setWidth] = useState(0);
  const percentage = Math.round(confidence * 100);

  useEffect(() => {
    const timer = setTimeout(() => setWidth(percentage), 100);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Confidence</span>
        <span className="font-medium">
          {percentage}% · {getConfidenceLabel(confidence)}
        </span>
      </div>
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-muted"
        role="meter"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Classification confidence ${percentage} percent`}
      >
        <motion.div
          className={`h-full rounded-full ${getConfidenceColor(confidence)}`}
          initial={{ width: 0 }}
          animate={{ width: `${width}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
