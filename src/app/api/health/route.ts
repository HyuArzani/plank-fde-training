import { env } from "@/lib/env";

export async function GET() {
  return Response.json(
    {
      status: "ok",
      environment: env.environment,
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: { "cache-control": "no-store" },
    },
  );
}
