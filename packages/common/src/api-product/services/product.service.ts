import type { Prisma } from "@internal/generated/api-product/prisma/client/index.js";
import { prisma } from "../prismaClient";
import type { TPaginationRequestSchema } from "../schemas/_common.schema";
import { convertPaginaton, defaultSortField, defaultSortOrder } from "../../utils/pagination";

export const getProductList = async (
  categoryCode: string,
  paginationRequest: Required<TPaginationRequestSchema>,
) => {
  const searchKeyword = paginationRequest.searchKeyword;
  const categoryArr = [];
  // AA11 11 23 30 051
  const code0 = categoryCode.substring(0, 4);
  if (categoryCode.length == 13) {
    categoryArr.push(code0);

    const code1 = categoryCode.substring(4, 6);
    if (code1 != "00") categoryArr.push(code1);

    const code2 = categoryCode.substring(6, 8);
    if (code2 != "00") categoryArr.push(code2);

    const code3 = categoryCode.substring(8, 10);
    if (code3 != "00") categoryArr.push(code3);
  }
  const categoryCodeSearchString = categoryArr.length > 0 ? categoryArr.join("") : undefined;

  const whereInput: Prisma.ProductWhereInput = {
    OR: [
      {
        name: {
          contains: searchKeyword,
        },
      },
      {
        summary: {
          contains: searchKeyword,
        },
      },
    ],
    primaryCatCode: {
      startsWith: categoryCodeSearchString,
    },
  };

  let { take, skip } = convertPaginaton(paginationRequest);
  const pageSize = take;

  const count = await prisma.product.count({
    where: whereInput,
  });

  if (skip > count) {
    const totalPage = Math.floor(count / pageSize) + 1;
    skip = (totalPage - 1) * pageSize;
  }

  const sortField = paginationRequest.sortField;
  const sortOrder = paginationRequest.sortOrder;
  const orderBy = {
    [sortField ? sortField : defaultSortField]: sortOrder ? sortOrder : defaultSortOrder,
  };

  const list = await prisma.product.findMany({
    where: whereInput,
    orderBy,
    take: pageSize,
    skip,
    select: {
      id: true,
      code: true,
      name: true,
      price: true,
      summary: true,
      imageUrl: true,
      brandName: true,
      averageRating: true,
      numberOfReviews: true,
      salesNumberString: true,
    },
  });

  const transformedList = list.map((item) => ({
    ...item,
    price: item.price.toFixed(2),
  }));

  return { list: transformedList, count };
};
