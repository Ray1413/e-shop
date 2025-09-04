import { z } from "@hono/zod-openapi";
import { SortOrderSchema } from "@internal/generated/api-product/prisma/zod-generator/index.js";

export const defaultSearchKeyword = "";

export const pageSizeList = [20, 40, 60];

export const defaultPageSize = pageSizeList[0];

export const defaultSortField = "id" as const;

export const defaultSortOrder = "asc" as const;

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
    pageSize: z.coerce
      .number()
      .int()
      .positive()
      .optional()
      .default(defaultPageSize)
      .refine((val) => pageSizeList.find((p) => p === val), {
        error: `Invalid option: expected one of: ${pageSizeList.join(" | ")}`,
      })
      .openapi({
        enum: pageSizeList,
      }),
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

export type TPaginationResponseSchema = z.infer<typeof PaginationResponseSchema>;

export const convertPaginaton = (paginationRequest: TPaginationRequestSchema) => {
  const pageSize = paginationRequest.pageSize || defaultPageSize;
  return {
    take: pageSize,
    skip: (paginationRequest.currentPage - 1) * pageSize,
  };
};
