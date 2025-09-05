import React from "react";
import { matchPath } from "react-router";
import { navItems } from "@/components/header";
import { productClient } from "@/lib/.server/openapi-clients";
import {
  ProductQuerySchema,
  type TProductListResponseSchema,
} from "@internal/common/api-product/schemas/product.schema.js";
import { defaultPageSize } from "@internal/common/api-product/schemas/pagination.schema.js";

export default async function productListLoader(request: Request) {
  const url = new URL(request.url);
  const pathInfo = matchPath("/:firstSegment/:category?", url.pathname);
  const mainCategoryCode = navItems.find((item) =>
    item.href.startsWith("/" + pathInfo?.params.firstSegment),
  )?.id;
  const subCategoryCode = pathInfo?.params.category;
  const categoryCode = subCategoryCode || mainCategoryCode || "";

  const currentPageString = url.searchParams.get("page") || "";
  let currentPage = isNaN(parseInt(currentPageString)) ? 1 : parseInt(currentPageString);

  const orderByString = url.searchParams.get("orderBy") || "";
  const [field, order] = orderByString.split(".");

  const sortFieldResult = ProductQuerySchema.shape.sortField.safeParse(field);
  const sortField = sortFieldResult.success ? sortFieldResult.data : undefined;

  const sortOrderResult = ProductQuerySchema.shape.sortOrder.safeParse(order);
  const sortOrder = sortOrderResult.success ? sortOrderResult.data : undefined;

  const { data, error } = await productClient.GET("/api/v1/products", {
    params: {
      query: {
        categoryCode,
        currentPage,
        searchKeyword: url.searchParams.get("keyword") || "",
        sortField,
        sortOrder,
      },
    },
  });

  let list: TProductListResponseSchema["data"] = [];
  let pagination: TProductListResponseSchema["pagination"] = {
    currentPage: 1,
    pageSize: defaultPageSize,
    totalItem: 0,
    totalPage: 0,
  };

  if (error) console.log(error);

  if (data) {
    list = data.data;
    pagination = data.pagination;
  }

  // await new Promise((res) => setTimeout(res, 1000));

  return {
    list,
    pagination,
  };
}
