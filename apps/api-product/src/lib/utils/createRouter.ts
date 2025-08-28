import { OpenAPIHono } from "@hono/zod-openapi";
import type { AppBindings } from "@/lib/types";
import { defaultErrorHook } from "@/lib/utils/defaultErrorHook";

export function createRouter() {
  return new OpenAPIHono<AppBindings>({
    defaultHook: defaultErrorHook,
  });
}
