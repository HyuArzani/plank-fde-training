import type { Metadata } from "next";
import { connection } from "next/server";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { config } from "@/lib/config";
import type { Environment } from "@/lib/config";
import { getHealth } from "@/lib/health";

export const metadata: Metadata = {
  title: "Deployment settings",
  description: "Application name, environment and deployment status.",
};

// The page is informational and must work without client-side JavaScript, so
// it blocks on the request instead of streaming the values into a fallback.
export const instant = false;

/** Production stands out; the lesser environments read as secondary. */
const ENVIRONMENT_VARIANT: Record<
  Environment,
  "default" | "secondary" | "outline"
> = {
  production: "default",
  preview: "secondary",
  development: "outline",
};

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 border-b border-border py-4 last:border-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium text-foreground">{children}</dd>
    </div>
  );
}

export default async function SettingsPage() {
  // Report the running deployment, not the one that built the page.
  await connection();
  const health = getHealth();
  const checkedAt = new Date().toISOString();

  return (
    <main className="flex flex-1 justify-center bg-background px-4 py-12 sm:px-6 sm:py-16">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Deployment settings</CardTitle>
          <CardDescription>
            Read-only view of how this deployment is configured.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="-my-4">
            <Row label="Application">{config.appName}</Row>
            <Row label="Environment">
              <Badge variant={ENVIRONMENT_VARIANT[config.environment]}>
                {config.environment}
              </Badge>
            </Row>
            <Row label="Deployment status">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-emerald-500"
                />
                {health.status === "ok" ? "Operational" : "Degraded"}
              </span>
            </Row>
            <Row label="Deployment commit">
              <code className="rounded-md bg-muted px-2 py-1 font-mono text-xs">
                {config.commit}
              </code>
            </Row>
            <Row label="Last checked">
              <time dateTime={checkedAt} className="font-mono text-xs">
                {checkedAt}
              </time>
            </Row>
          </dl>
        </CardContent>
      </Card>
    </main>
  );
}
