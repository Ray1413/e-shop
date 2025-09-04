import React from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/shadcn/ui/breadcrumb";
import { useMatch, useSearchParams } from "react-router";
import type { TCategoryTreeSchema } from "@internal/common/api-product/schemas/category.schema.js";
import { navItems } from "@/components/header";

const flattenCategoryTree = (categoryTree: TCategoryTreeSchema[]) => {
  return categoryTree.reduce(
    (result: TCategoryTreeSchema[], curr: TCategoryTreeSchema): TCategoryTreeSchema[] => {
      return [...result, { ...curr, children: [] }, ...flattenCategoryTree(curr.children)];
    },
    [],
  );
};

const getBreadcrumbList = (
  flatCategoryTree: TCategoryTreeSchema[],
  categoryItem?: TCategoryTreeSchema,
): TCategoryTreeSchema[] => {
  if (categoryItem) {
    return [
      ...getBreadcrumbList(
        flatCategoryTree,
        flatCategoryTree.find((item) => item.code === categoryItem.parentCode),
      ),
      categoryItem,
    ];
  }
  return [];
};

export default function CategoryBreadcrumb({
  categoryTree,
}: {
  categoryTree: TCategoryTreeSchema[];
}) {
  const pathInfo = useMatch("/:firstSegment/:category?");
  const [searchParams] = useSearchParams();
  const searchKeyword = searchParams.get("keyword");

  const flatCategoryTree = flattenCategoryTree(categoryTree);

  const categoryCode =
    pathInfo?.params.category ||
    navItems.find((item) => item.href.startsWith("/" + pathInfo?.params.firstSegment))?.id;

  const currentCategory = categoryCode
    ? flatCategoryTree.find((item) => item.code === categoryCode)
    : undefined;

  const breadcrumbList = getBreadcrumbList(flatCategoryTree, currentCategory);

  return (
    <div data-testid="category-breadcrumb" className="py-1">
      {breadcrumbList.length > 0 ? (
        <Breadcrumb>
          <BreadcrumbList className="text-base">
            {breadcrumbList.flatMap((item, index, arr) => {
              const list: React.ReactNode[] = [
                <BreadcrumbItem key={item.code}>
                  <BreadcrumbPage>{item.name}</BreadcrumbPage>
                </BreadcrumbItem>,
              ];

              if (index != arr.length - 1) list.push(<BreadcrumbSeparator key={index} />);

              return list;
            })}

            {Boolean(searchKeyword) && (
              <>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>
                    <span className="text-orange-800">"{searchKeyword}"</span>
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </>
            )}
          </BreadcrumbList>
        </Breadcrumb>
      ) : (
        <span>&nbsp;</span>
      )}
    </div>
  );
}
