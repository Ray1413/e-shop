import "tsx";
import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { checkEnv } from "./checkEnv";

const envObj = checkEnv();

const { getFullVersion } = await import("@internal/common/utils/getFullVersion.js");
const fullVersion = await getFullVersion();

export default defineConfig({
  optimizeDeps: {
    include: [
      "@tanem/react-nprogress",
      "embla-carousel-autoplay",
      "embla-carousel-react",
      "lucide-react",
      "class-variance-authority",
      "clsx",
      "tailwind-merge",
      "zod",
      "@hono/zod-openapi",
      ...fs.readdirSync("node_modules/@radix-ui").map((dirname) => path.join("@radix-ui", dirname)),
    ],
  },
  define: {
    ...Object.entries(envObj).reduce(
      (pre, curr) => ({
        ...pre,
        [`process.env.${curr[0]}`]: JSON.stringify(curr[1]),
      }),
      {},
    ),
    [`process.env.${"APP_VERSION" satisfies keyof typeof envObj}`]: JSON.stringify(fullVersion),
  },
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
});
