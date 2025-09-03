import { z, type Hook, type OpenAPIHonoOptions } from "@hono/zod-openapi";
import type { Env } from "hono";

type ErrorHook<E extends Env = Env> = OpenAPIHonoOptions<E>["defaultHook"];

export const defaultErrorHook: ErrorHook = (result, c) => {
  if (!result.success) {
    // console.log(result.error);
    return c.json(
      {
        success: result.success,
        errors: z.treeifyError(result.error),
      },
      400,
    );
  }
};
