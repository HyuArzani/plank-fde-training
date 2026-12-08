import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowRight, Bot } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "WorkBot",
  description:
    "An AI-powered assistant that helps coordinate and automate workflows.",
};

export default function Home() {
  return (
    <>
      <header className="border-b border-border">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <span className="flex items-center gap-2 font-semibold tracking-tight text-foreground">
            <Bot className="size-5 text-muted-foreground" />
            WorkBot
          </span>
          <nav>
            <Link
              href="/settings"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Settings
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center bg-background px-4 py-20 sm:px-6 sm:py-28">
        <div className="flex w-full max-w-2xl flex-col items-start gap-6 text-left">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Workflows that run themselves
          </h1>
          <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            WorkBot is an AI-powered assistant that helps teams coordinate and
            automate their workflows — routing work to the right people,
            handling the repetitive steps on its own, and keeping everyone to
            one shared view of what is in flight.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Link
              href="/settings"
              className={buttonVariants({
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              Open deployment settings
              <ArrowRight data-icon="inline-end" />
            </Link>
            <a
              href="/api/health"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              <Activity data-icon="inline-start" />
              Check health API
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
