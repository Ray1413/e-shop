import { matchPath } from "react-router";
import { navItems } from "@/components/header";
import type { TCategoryTreeSchema } from "@internal/common/api-product/schemas/category.schema.js";
import { productClient } from "@/lib/.server/openapi-clients";

export async function categoryTreeLoader(request: Request) {
  const pathInfo = matchPath("/:firstSegment/:category?", new URL(request.url).pathname);
  const mainCategoryCode = navItems.find((item) =>
    item.href.startsWith("/" + pathInfo?.params.firstSegment),
  )?.id;
  const subCategoryCode = pathInfo?.params.category;
  let categoryTree: TCategoryTreeSchema[] = [];
  if (mainCategoryCode) {
    const { data, error } = await productClient.GET("/api/v1/categories/tree", {
      params: {
        query: { mainCategoryCode, subCategoryCode },
      },
    });
    // if (error) console.log(error);
    if (data) categoryTree = data;
  }

  // await new Promise((res) => setTimeout(res, 2000));
  return categoryTree;
}
