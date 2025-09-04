import { createRouter } from "@/lib/utils/createRouter";
import { createRoute } from "@hono/zod-openapi";
import {
  ProductListResponseSchema,
  ProductQuerySchema,
} from "@internal/common/api-product/schemas/product.schema.js";
import { getProductList } from "@internal/common/api-product/services/product.service.js";
import {
  defaultPageSize,
  defaultSearchKeyword,
  defaultSortField,
  defaultSortOrder,
} from "@internal/common/api-product/schemas/pagination.schema.js";
import { defaultErrorResponses } from "@internal/common/utils/hono/defaultErrorResponses.js";

export const tags = ["Product"];

export const productRoute = createRouter()
  //
  .basePath("/products")

  /**
   * Route: Get /products
   */
  .openapi(
    // Route config
    createRoute({
      path: "/",
      method: "get",
      tags,
      request: {
        query: ProductQuerySchema,
      },
      responses: {
        200: {
          content: {
            "application/json": {
              schema: ProductListResponseSchema,
            },
          },
          description: "Get product list",
        },
        ...defaultErrorResponses,
      },
    }),

    // Route handler
    async (c) => {
      const queryParams = c.req.valid("query");
      let {
        categoryCode,
        searchKeyword = defaultSearchKeyword,
        currentPage,
        pageSize,
        sortField = defaultSortField,
        sortOrder = defaultSortOrder,
      } = queryParams;

      const { list, count } = await getProductList(categoryCode, {
        searchKeyword,
        currentPage,
        pageSize,
        sortField,
        sortOrder,
      });

      const totalPage = count == 0 ? 0 : Math.floor(count / defaultPageSize) + 1;
      currentPage = Math.min(currentPage, totalPage);

      return c.json(
        {
          data: list,
          pagination: {
            searchKeyword,
            currentPage,
            pageSize,
            sortField,
            sortOrder,
            totalItem: count,
            totalPage,
          },
        },
        200,
      );
    },
  );
