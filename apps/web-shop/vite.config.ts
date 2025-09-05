import "tsx";
import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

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
    "process.env.__APP_VERSION__": JSON.stringify(fullVersion),
  },
  plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
});
