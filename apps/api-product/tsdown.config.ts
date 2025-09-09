import { defineConfig } from "tsdown";
import { getFullVersion } from "@internal/common/utils/getFullVersion.js";
import { checkEnv } from "./checkEnv";

const envObj = checkEnv();

const fullVersion = await getFullVersion();

export default defineConfig((options) => {
  return {
    entry: ["server.ts"],
    format: "esm",
    noExternal: [/@internal\/(?!generated\b)/],
    outDir: "dist",
    clean: !options.watch,
    skipNodeModulesBundle: true,
    onSuccess: !options.watch ? undefined : "node dist/server.js",
    env: {
      ...Object.entries(envObj).reduce((pre, curr) => ({ ...pre, [`${curr[0]}`]: curr[1] }), {}),
      [`${"APP_VERSION" satisfies keyof typeof envObj}`]: fullVersion,
    },
  };
});
