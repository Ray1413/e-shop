import "tsx";
import { defineConfig } from "tsup";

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
        "process.env.__APP_VERSION__": JSON.stringify(fullVersion),
      };
    },
  };
});
