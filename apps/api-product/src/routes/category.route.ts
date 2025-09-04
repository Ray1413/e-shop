import { createRouter } from "@/lib/utils/createRouter";
import { createRoute } from "@hono/zod-openapi";
import {
  CategoryTreeSchema,
  CategoryTreeParamsSchema,
} from "@internal/common/api-product/schemas/category.schema.js";
import { getCategoryTree } from "@internal/common/api-product/services/category.service.js";
import { defaultErrorResponses } from "@internal/common/utils/hono/defaultErrorResponses.js";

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
      path: "/tree",
      method: "get",
      tags,
      request: {
        query: CategoryTreeParamsSchema,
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
        ...defaultErrorResponses,
      },
    }),
    // Route handler
    async (c) => {
      const { mainCategoryCode, subCategoryCode } = c.req.valid("query");
      const categoryTree = await getCategoryTree(mainCategoryCode, subCategoryCode);
      return c.json(categoryTree, 200);
    },
  );
