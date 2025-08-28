import type { Product } from "@internal/generated/api-product/prisma/client/index.js";

export type ProcuctItem = Pick<
  Product,
  | "id"
  | "code"
  | "name"
  | "summary"
  | "imageUrl"
  | "brandName"
  | "averageRating"
  | "numberOfReviews"
  | "salesNumberString"
> & {
  price: string;
};
