import "tsx";
import { defineConfig } from "tsup";
import { checkEnv } from "./checkEnv";

const envObj = checkEnv();

const { getFullVersion } = await import("@internal/common/utils/getFullVersion.js");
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
    esbuildOptions(options, context) {
      options.define = {
        ...Object.entries(envObj).reduce(
          (pre, curr) => ({
            ...pre,
            [`process.env.${curr[0]}`]: JSON.stringify(curr[1]),
          }),
          {},
        ),
        [`process.env.${"APP_VERSION" satisfies keyof typeof envObj}`]: JSON.stringify(fullVersion),
      };
    },
  };
});
