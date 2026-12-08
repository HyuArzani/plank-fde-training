/**
 * The single place `process.env` is read.
 *
 * Values are resolved and validated when this module is first imported, so a
 * bad configuration fails at startup rather than inside a request. Import
 * `config` from here instead of reading `process.env` elsewhere.
 */

const ENVIRONMENTS = ["development", "preview", "production"] as const;

export type Environment = (typeof ENVIRONMENTS)[number];

const DEFAULT_APP_NAME = "WorkBot";
const SHORT_SHA_LENGTH = 7;

/** Stands in for the commit when the build is not from a Vercel git deploy. */
const LOCAL_COMMIT = "local";

/**
 * Reads a variable at request time, treating empty or whitespace-only values
 * as unset. Indexed access keeps the bundler from inlining the build-time
 * value, so a promoted deployment reports the environment it is serving.
 */
function read(name: string): string | undefined {
  const trimmed = process.env[name]?.trim();
  return trimmed === "" ? undefined : trimmed;
}

function parseEnvironment(): Environment {
  // Vercel sets VERCEL_ENV to production, preview or development. Outside
  // Vercel it is absent, so local runs report development.
  const value = read("VERCEL_ENV");

  if (value === undefined) {
    return "development";
  }

  if (!ENVIRONMENTS.includes(value as Environment)) {
    throw new Error(
      `Invalid VERCEL_ENV "${value}". Expected one of: ${ENVIRONMENTS.join(", ")}.`,
    );
  }

  return value as Environment;
}

function parseCommit(): string {
  // Vercel sets the full SHA on git deploys; only the short form is reported.
  const sha = read("VERCEL_GIT_COMMIT_SHA");

  return sha?.slice(0, SHORT_SHA_LENGTH) ?? LOCAL_COMMIT;
}

export const config = {
  appName: read("APP_NAME") ?? DEFAULT_APP_NAME,
  environment: parseEnvironment(),
  commit: parseCommit(),
} as const;
