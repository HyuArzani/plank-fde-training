import { connection } from "next/server";

import { getHealth } from "@/lib/health";

export async function GET() {
  // Without this the handler reads no request-time API, so Next prerenders the
  // response at build time and the endpoint reports the build's commit forever.
  await connection();

  return Response.json(getHealth(), {
    status: 200,
    headers: { "cache-control": "no-store" },
  });
}
