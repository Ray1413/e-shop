import { createRouter } from "@/lib/utils/createRouter";
import { createRoute } from "@hono/zod-openapi";
import { z } from "@hono/zod-openapi";
import {
  CategoryTreeSchema,
  CategoryTreeParamsSchema,
} from "@internal/common/api-product/schemas/category.schema.js";
import { getCategoryTree } from "@internal/common/api-product/services/category.service.js";

export const tags = ["Category"];

export const categoryRoute = createRouter()
  //
  .basePath("/categories")

  /**
   * Route: Get /categories/tree
   */
  .openapi(
    // Route config
    createRoute({
      path: "/tree/{categoryCode}",
      method: "get",
      tags,
      request: {
        params: CategoryTreeParamsSchema,
      },
      responses: {
        200: {
          content: {
            "application/json": {
              schema: CategoryTreeSchema.array(),
            },
          },
          description: "Get category tree",
        },
      },
    }),
    // Route handler
    async (c) => {
      const { categoryCode = "AA11000000000" } = c.req.param();
      const categoryTree = await getCategoryTree(categoryCode);
      return c.json(categoryTree, 200);
    },
  );
