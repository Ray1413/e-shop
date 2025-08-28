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

const CategoryModelSchemaPick = CategoryModelSchema.pick({
  id: true,
  code: true,
  name: true,
  parentCode: true,
  level: true,
  count: true,
});

export const CategoryTreeItemSchema = z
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
      return z.array(CategoryTreeItemSchema).openapi({
        description: "Category list",
        type: "array",
        items: {
          type: "object",
          $ref: "#/components/schemas/CategoryTreeItemSchema",
        },
      });
    },
  })
  .openapi("CategoryTreeItemSchema", { description: "Category" });

export type CategoryTreeItemSchemaType = z.infer<typeof CategoryTreeItemSchema>;
