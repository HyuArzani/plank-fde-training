import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowRight, SlidersHorizontal } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Plank FDE Training",
  description:
    "A demonstration of an AI-assisted Forward Deployed Engineering workflow.",
};

const features = [
  {
    title: "Health API",
    description:
      "GET /api/health reports status, environment and timestamp as JSON.",
    href: "/api/health",
    icon: Activity,
  },
  {
    title: "Deployment Settings",
    description:
      "A read-only view of the application name, environment and status.",
    href: "/settings",
    icon: SlidersHorizontal,
  },
];

export default function Home() {
  return (
    <main className="flex flex-1 justify-center bg-background px-4 py-16 sm:px-6 sm:py-24">
      <div className="flex w-full max-w-3xl flex-col gap-12">
        <header className="flex flex-col items-start gap-5">
          <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
            AI FDE Course
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Plank FDE Training
          </h1>
          <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            This project demonstrates an AI-assisted Forward Deployed
            Engineering workflow: shipping small, reviewed increments of a
            production-shaped application, with the commit history as the record
            of how it was built.
          </p>
          <Link
            href="/settings"
            className={buttonVariants({ size: "lg", className: "mt-1" })}
          >
            View deployment settings
            <ArrowRight data-icon="inline-end" />
          </Link>
        </header>

        <section className="flex flex-col gap-4">
          <h2 className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
            Available features
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {features.map(({ title, description, href, icon: Icon }) => (
              <li key={href}>
                <Link href={href} className="group block h-full rounded-xl">
                  <Card className="h-full transition-colors group-hover:border-ring">
                    <CardHeader>
                      <Icon className="mb-2 size-5 text-muted-foreground" />
                      <CardTitle>{title}</CardTitle>
                      <CardDescription>{description}</CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
