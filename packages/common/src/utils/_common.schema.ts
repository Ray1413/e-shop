import { z } from "@hono/zod-openapi";

export const ErrorResponseSchema = z
  .object({
    code: z.string().openapi({ description: "Custom error code" }),
    message: z.string().openapi({ description: "Error message" }),
    treeifyError: z
      .any()
      .optional()
      .openapi({
        description:
          "Validation Error. Error object returned by z.treeifyError(), detail: https://zod.dev/error-formatting#ztreeifyerror",
        example: {
          errors: ['Unrecognized key: "extraKey"'],
          properties: {
            username: { errors: ["Invalid input: expected string, received number"] },
            favoriteNumbers: {
              errors: [],
              items: [
                undefined,
                {
                  errors: ["Invalid input: expected number, received string"],
                },
              ],
            },
          },
        },
      }),
  })
  .openapi("ErrorResponse");

export type TErrorResponseSchema = z.infer<typeof ErrorResponseSchema>;
