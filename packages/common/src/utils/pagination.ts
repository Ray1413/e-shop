import type { TPaginationRequestSchema } from "../api-product/schemas/_common.schema";

export const defaultSearchKeyword = "";

export const defaultPageSize = 20;

export const defaultSortField = "id" as const;

export const defaultSortOrder = "asc" as const;

export const convertPaginaton = (paginationRequest: TPaginationRequestSchema) => {
  const pageSize = paginationRequest.pageSize || defaultPageSize;
  return {
    take: pageSize,
    skip: (paginationRequest.currentPage - 1) * pageSize,
  };
};
