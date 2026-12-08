import { env } from "@/lib/env";
import type { Environment } from "@/lib/env";

export type Health = {
  status: "ok";
  environment: Environment;
  timestamp: string;
};

/**
 * The deployment's current state, shared by the health endpoint and the
 * settings page so both report the same thing.
 *
 * Reads the clock, so callers that render it must be request-time (see
 * `connection()` in the settings page).
 */
export function getHealth(): Health {
  return {
    status: "ok",
    environment: env.environment,
    timestamp: new Date().toISOString(),
  };
}
