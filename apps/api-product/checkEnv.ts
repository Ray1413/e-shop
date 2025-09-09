import { z } from "zod";
import packageConfig from "./package.json" with { type: "json" };

const pkgVersion = packageConfig.version || "0.0.0";

export const EnvSchema = z.object({
  APP_ENV: z.string(),
  APP_VERSION: z.string().optional().default(pkgVersion),
  APP_VERSION_SHORT: z.string().optional().default(pkgVersion),
});

export type TEnvSchema = z.infer<typeof EnvSchema>;

declare global {
  namespace NodeJS {
    interface ProcessEnv extends TEnvSchema {}
  }
}

/**
 * When not using build tools.
 *
 * - The method checkEnv() should be called before using process.env to aviod ReferenceError (not defined)
 *
 * When using build tools like vite, tsdown or tsup,
 *
 * - Do not use the destructuring syntax: const { APP_ENV } = process.env;
 *
 * - The values in process.env will be defined or replaced by build tools.
 *
 * - For more detail, check the config files (tsdown.config.ts | tsup.config.ts | vite.config.ts) and the official webstes:
 *
 * - vite: https://vite.dev/config/shared-options.html#define
 *
 * - tsdown: https://tsdown.dev/reference/api/Interface.Options#env
 *
 * - tsup (esbuildOptions): https://esbuild.github.io/api/#define
 */
export const checkEnv = () => {
  const parseResult = EnvSchema.required().safeParse(process.env);
  if (parseResult.error) {
    const foregroundRed = "\x1b[31m";
    const reset = "\x1b[0m";
    const line = "\n=========================================================================\n";
    console.log(
      `\n${foregroundRed}Invalid env variables. Please check the env files and Make sure load the env files with dotenvx command${reset}\n`,
    );
    throw new Error(line + z.prettifyError(parseResult.error) + line);
  }
  process.env = { ...process.env, ...parseResult.data };

  return parseResult.data;
};
