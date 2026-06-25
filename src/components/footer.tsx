import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border/60 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold">QueueStorm Ticket Classifier</p>
            <p className="mt-1 text-sm text-muted-foreground">
              AI-powered fintech support ticket routing with rule-based fallback.
            </p>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/analyzer" className="hover:text-foreground transition-colors">
              Demo
            </Link>
            <Link href="/docs" className="hover:text-foreground transition-colors">
              API
            </Link>
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Deploy
            </a>
          </div>
        </div>
        <Separator className="my-6" />
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} QueueStorm. Built for fintech support teams.
        </p>
      </div>
    </footer>
  );
}
