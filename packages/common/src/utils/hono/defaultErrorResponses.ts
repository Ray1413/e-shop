import type { RouteConfig } from "@hono/zod-openapi";
import { ErrorResponseSchema } from "../_common.schema";

export const defaultErrorResponses: RouteConfig["responses"] = {
  default: {
    content: {
      "application/json": {
        schema: ErrorResponseSchema,
      },
    },
    description: "Error",
  },
};
