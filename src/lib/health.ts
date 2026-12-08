import { config } from "@/lib/config";

export type Health = {
  status: "ok";
  commit: string;
};

/**
 * The deployment's current state, shared by the health endpoint and the
 * settings page so both report the same thing.
 */
export function getHealth(): Health {
  return {
    status: "ok",
    commit: config.commit,
  };
}
