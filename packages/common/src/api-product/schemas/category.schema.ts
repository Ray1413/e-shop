import { z } from "@hono/zod-openapi";
import { CategoryModelSchema } from "@internal/generated/api-product/prisma/zod-generator/index.js";

//////////////////////////////////////////////////////////////////////////////////////////////////

// const picked = CategoryModelSchema.pick({ name: true, code: true, level: true });
// const Schema1 = z
//   .object({
//     name: z.string().openapi({}),
//     code: z.string(),
//     level: z.number().openapi({ description: "cate level", example: 101 }),
//   } satisfies typeof picked.shape)
//   .extend({
//     ext: z.string().openapi({ example: "ext field" }),
//   })
//   .openapi("Schema1", { description: "Schema 1" });

// const Schema2 = z.object({
//   name: z.string().openapi({}),
//   code: z.string(),
//   level: z.number(),
//   a: z.string(),
// }) satisfies typeof picked;

// let Schema3 = CategoryModelSchema.pick({ name: true, code: true, level: true });
// Schema3 = Schema3.openapi("Schema3", {
//   description: "s3",
//   example: {
//     name: "",
//     code: "",
//     level: 1,
//   } satisfies z.infer<typeof Schema3>,
// });

//////////////////////////////////////////////////////////////////////////////////////////////////

export const CategoryTreeParamsSchema = z.object({
  mainCategoryCode: z.string().openapi({
    param: {
      examples: {
        "Supermarket categories": {
          description: "Supermarket categories",
          value: "AA11000000000",
        },
        "Personal care and health categories": {
          description: "Personal care and health categories",
          value: "AA13000000000",
        },
      },
    },
  }),
  subCategoryCode: z
    .string()
    .optional()
    .openapi({
      param: {
        examples: {
          "水果 蔬菜 鮮花": {
            description: "水果 蔬菜 鮮花",
            value: "AA11080000000",
          },
          護膚用品: {
            description: "護膚用品",
            value: "AA13100000000",
          },
        },
      },
    }),
});

const CategoryModelSchemaPick = CategoryModelSchema.pick({
  id: true,
  code: true,
  name: true,
  parentCode: true,
  level: true,
  count: true,
});

export const CategoryTreeSchema = z
  .object({
    id: z.number().openapi({ example: 1 }),
    code: z.string(),
    name: z.string(),
    parentCode: z.string(),
    level: z.number(),
    count: z.number(),
  } satisfies typeof CategoryModelSchemaPick.shape)
  .extend({
    defaultOpen: z.boolean().optional().openapi({ example: "false" }),
    get children() {
      return z.array(CategoryTreeSchema).openapi({
        description: "Category list",
        type: "array",
        items: {
          type: "object",
          $ref: "#/components/schemas/CategoryTree",
        },
      });
    },
  })
  .openapi("CategoryTree", { description: "Category tree list" });

export type TCategoryTreeSchema = z.infer<typeof CategoryTreeSchema>;
