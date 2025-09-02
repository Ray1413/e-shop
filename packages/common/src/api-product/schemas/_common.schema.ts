import { z } from "@hono/zod-openapi";
import { SortOrderSchema } from "@internal/generated/api-product/prisma/zod-generator/index.js";
import { defaultPageSize } from "../../utils/pagination";

export const categoryCodeSchema = z.string().openapi({
  param: {
    examples: {
      supermarket: {
        description: "Supermarket categories",
        value: "AA11000000000",
      },
      "personal-care-and-health": {
        description: "Personal care and health categories",
        value: "AA13000000000",
      },
    },
  },
});

export const PaginationRequestSchema = z
  .object({
    searchKeyword: z.string().optional(),
    currentPage: z.coerce
      .number()
      .int()
      .positive()
      .optional()
      .default(1)
      .openapi({ description: "Start from 1 (e.g. 1, 2, 3)" }),
    pageSize: z.coerce.number().int().positive().optional().default(defaultPageSize),
    sortField: z.string().optional(),
    sortOrder: SortOrderSchema.optional(),
  })
  .openapi("PaginationRequest");

export type TPaginationRequestSchema = z.infer<typeof PaginationRequestSchema>;

export const PaginationResponseSchema = z
  .object({
    ...PaginationRequestSchema.shape,
    totalItem: z.int(),
    totalPage: z.int(),
  })
  .openapi("PaginationResponse");
