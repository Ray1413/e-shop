import type { Env } from "hono";
import { z, type OpenAPIHonoOptions } from "@hono/zod-openapi";
import { createErrorResponseBody } from "@internal/common/utils/createErrorResponse.js";

type ErrorHook<E extends Env = Env> = OpenAPIHonoOptions<E>["defaultHook"];

export const defaultErrorHook: ErrorHook = (result, c) => {
  if (!result.success) {
    // console.log(result.error);

    const errorResponseBody = createErrorResponseBody({
      code: "400",
      message: "(defaultErrorHook) Validation Error",
      treeifyError: z.treeifyError(result.error),
    });

    return c.json(errorResponseBody, 400);
  }
};
