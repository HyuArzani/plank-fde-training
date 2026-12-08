import { getHealth } from "@/lib/health";

export async function GET() {
  return Response.json(getHealth(), {
    status: 200,
    headers: { "cache-control": "no-store" },
  });
}
