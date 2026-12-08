/**
 * The single place `process.env` is read.
 *
 * Variables are validated when this module is first imported, so a bad
 * configuration fails at startup rather than inside a request. Import `env`
 * from here instead of reading `process.env` elsewhere.
 */

const ENVIRONMENTS = ["development", "test", "preview", "production"] as const;

export type Environment = (typeof ENVIRONMENTS)[number];

function parseEnvironment(): Environment {
  // APP_ENV names the deployment environment and may differ from NODE_ENV,
  // which the build toolchain controls (a preview deploy is a production build).
  const value = process.env.APP_ENV ?? process.env.NODE_ENV;

  if (!ENVIRONMENTS.includes(value as Environment)) {
    throw new Error(
      `Invalid environment "${value}". Expected one of: ${ENVIRONMENTS.join(", ")}.`,
    );
  }

  return value as Environment;
}

export const env = {
  appName: process.env.APP_NAME ?? "WorkBot",
  environment: parseEnvironment(),
} as const;
