"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  FileText,
  ShieldAlert,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Bot,
    title: "AI Ticket Classification",
    description:
      "Groq-powered LLM analysis routes tickets to the right department with high accuracy.",
  },
  {
    icon: ShieldAlert,
    title: "Fraud Detection",
    description:
      "Automatically flags phishing, OTP scams, and social engineering attempts for fraud teams.",
  },
  {
    icon: Zap,
    title: "Severity Prioritization",
    description:
      "Critical and high-severity cases are escalated instantly so agents respond to urgent issues first.",
  },
  {
    icon: FileText,
    title: "Agent Summaries",
    description:
      "Safe, professional summaries help support agents understand issues without reading full threads.",
  },
];

const stats = [
  { label: "Case Types", value: "5" },
  { label: "Avg Response", value: "<200ms" },
  { label: "Uptime Target", value: "99.9%" },
  { label: "Fallback Engine", value: "Always On" },
];

const workflow = [
  { step: "01", title: "Receive", desc: "Ticket arrives via app, SMS, or call center" },
  { step: "02", title: "Classify", desc: "Groq AI analyzes message with rule fallback" },
  { step: "03", title: "Route", desc: "Department and severity assigned automatically" },
  { step: "04", title: "Review", desc: "Critical cases flagged for human review" },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5" />
            Fintech Support Intelligence
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            QueueStorm Ticket Classifier
          </h1>
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
            Automatically classify customer support tickets, detect fraud risks,
            prioritize urgent cases, and help support teams respond faster.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/analyzer"
              className={cn(buttonVariants({ size: "lg" }), "gap-2")}
            >
              Try Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/docs"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              View API Docs
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="border-y border-border/60 bg-card/30 py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight">Built for fintech support</h2>
          <p className="mt-3 text-muted-foreground">
            Enterprise-grade classification with AI speed and rule-based reliability.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="h-full border-border/60 transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-t border-border/60 bg-card/20 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-center gap-3">
            <Workflow className="h-6 w-6" />
            <h2 className="text-3xl font-bold tracking-tight">Classification workflow</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative rounded-xl border border-border/60 bg-background p-6"
              >
                <span className="text-xs font-mono text-muted-foreground">{item.step}</span>
                <h3 className="mt-2 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
