import type { CategoryTreeItemSchemaType } from "@/lib/schemas/category.schema";
import type { Prisma } from "@internal/generated/api-product/prisma/client/index.js";
import { prisma } from "@/lib/utils/prismaClient";

export const getCategoryTree = async (mainCategoryCode: string, subCategoryCode?: string) => {
  const whereInput: Prisma.CategoryWhereInput = {
    isDelete: false,
  };

  const orderByInput: Prisma.CategoryOrderByWithRelationInput = { id: "asc" };

  const categoryList = await prisma.category.findMany({
    where: whereInput,
    orderBy: orderByInput,
    select: {
      id: true,
      code: true,
      name: true,
      parentCode: true,
      level: true,
      count: true,
    },
  });

  const getChildren = (treeItem: CategoryTreeItemSchemaType) => {
    const list = categoryList
      .filter((cate) => treeItem.code == cate.parentCode)
      .map(
        (item): CategoryTreeItemSchemaType => ({
          ...item,
          children: [],
        }),
      );

    let selected = treeItem.code === subCategoryCode;

    list.forEach((item) => {
      const { list: childList, selected: childSelected } = getChildren(item);
      item.children = childList;
      if (item.code === subCategoryCode || childSelected) {
        selected = true;
      }
    });

    treeItem.defaultOpen = selected;

    return { list, selected };
  };

  const result: CategoryTreeItemSchemaType[] = categoryList
    // .filter((item) => item.level == 0)
    .filter((item) => item.code == mainCategoryCode)
    .map((item) => ({ ...item, children: [] }));
  result.forEach((item) => {
    item.children = getChildren(item).list;
    item.defaultOpen = true;
  });

  return result;
};
