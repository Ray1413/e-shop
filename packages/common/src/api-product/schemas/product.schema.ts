import { z } from "@hono/zod-openapi";
import { categoryCodeSchema } from "./_common.schema";
import { PaginationRequestSchema, PaginationResponseSchema } from "./pagination.schema";
import {
  ProductModelSchema,
  ProductScalarFieldEnumSchema,
} from "@internal/generated/api-product/prisma/zod-generator/index.js";

export const ProductQuerySchema = z.object({
  categoryCode: categoryCodeSchema,
  ...PaginationRequestSchema.shape,
  sortField: ProductScalarFieldEnumSchema.extract(["name", "price", "averageRating"]).optional(),
});

export const ProductModelSchemaPick = ProductModelSchema.pick({
  id: true,
  code: true,
  name: true,
  summary: true,
  imageUrl: true,
  brandName: true,
  averageRating: true,
  numberOfReviews: true,
  salesNumberString: true,
});

export const ProductSchema = ProductModelSchemaPick.extend({
  price: z.string(),
});

export const ProductListResponseSchema = z
  .object({
    data: ProductSchema.array(),
    pagination: PaginationResponseSchema,
  })
  .openapi("ProductListResponse");
