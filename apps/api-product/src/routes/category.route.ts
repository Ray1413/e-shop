import { CategoryTreeItemSchema } from "@/lib/schemas/category.schema";
import { getCategoryTree } from "@/lib/services/category.service";
import { createRouter } from "@/lib/utils/createRouter";
import { createRoute } from "@hono/zod-openapi";
import { z } from "@hono/zod-openapi";

export const categoryRoute = createRouter()
  //
  .basePath("/categories")

  /**
   * Route: Get /categories/tree
   */
  .openapi(
    // Route config
    createRoute({
      method: "get",
      path: "/tree/{categoryCode}",
      request: {
        params: z.object({
          categoryCode: z.string().openapi({ example: "AA11000000000" }),
        }),
      },
      responses: {
        200: {
          content: {
            "application/json": {
              schema: z.array(CategoryTreeItemSchema),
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
