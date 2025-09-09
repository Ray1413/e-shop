import { createRouter } from "@/lib/utils/createRouter";
import { createRoute } from "@hono/zod-openapi";
import { VersionInfoSchema } from "@internal/common/api-product/schemas/version.schema.js";

export const tags = ["Version"];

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
      tags,
      responses: {
        200: {
          content: {
            "application/json": {
              schema: VersionInfoSchema,
            },
          },
          description: "Get the version of application.",
        },
      },
    }),
    // route handle
    async (c) => {
      return c.json({ version: process.env.APP_VERSION }, 200);
    },
  );
