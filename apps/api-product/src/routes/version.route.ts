import { createRouter } from "@/lib/utils/createRouter";
import { createRoute } from "@hono/zod-openapi";
import { z } from "@hono/zod-openapi";

export const versionRoute = createRouter()
  //
  .basePath("/version")

  /**
   * Route: Get /version
   */
  .openapi(
    // route config
    createRoute({
      path: "/",
      method: "get",
      responses: {
        200: {
          content: {
            "application/json": {
              schema: z
                .object({ version: z.string().openapi({ example: "0.0.0" }) })
                .openapi("GetVersionResult"),
            },
          },
          description: "Get the version of application.",
        },
      },
    }),
    // route handle
    async (c) => {
      // 'process.env.__APP_VERSION__' will be replaced at build time, see tsup.config.ts for details.
      return c.json({ version: process.env.__APP_VERSION__ || "0.0.0" }, 200);
    },
  );
