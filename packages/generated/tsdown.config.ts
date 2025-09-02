import { defineConfig } from "tsdown";

export default defineConfig((options) => {
  return {
    entry: ["api-product/prisma/dist/zod-generator/schemas/index.ts"],
    format: "esm",
    dts: true,
    outDir: "api-product/prisma/dist/zod-generator-build",
    clean: !options.watch,
    skipNodeModulesBundle: true,
  };
});
