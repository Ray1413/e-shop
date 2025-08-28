import { getFullVersion } from "@internal/common/utils/getFullVersion.js";
import { defineConfig } from "tsdown";

const fullVersion = await getFullVersion();

export default defineConfig((options) => {
  return {
    entry: ["server.ts"],
    format: "esm",
    noExternal: [/@internal\/(?!generated\b)/],
    outDir: "build",
    clean: !options.watch,
    skipNodeModulesBundle: true,
    onSuccess: !options.watch ? undefined : "node build/server.js",
    env: {
      __APP_VERSION__: fullVersion,
    },
  };
});
