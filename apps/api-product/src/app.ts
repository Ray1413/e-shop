import { OpenAPIHono } from "@hono/zod-openapi";
import { HTTPException } from "hono/http-exception";
import { cors } from "hono/cors";
import { setupOpenapi } from "@/lib/utils/setupOpenapi";
import { v1Router } from "@/routes/_v1Router";
import { createErrorResponseBody } from "@internal/common/utils/createErrorResponse.js";

const app = new OpenAPIHono()
  /**
   * Setup middlewares
   */
  // .use(
  //   cors({
  //     origin: ["http://localhost:8001"],
  //   }),
  // )

  /**
   * Setup routers
   */
  .route("/", v1Router);

/**
 * Error handling
 */
app.onError((err, c) => {
  console.error("err", err);
  if (err instanceof HTTPException) {
    // Get the custom response
    return err.getResponse();
  }

  const errorResponseBody = createErrorResponseBody({
    code: "500",
    message: "(app.onError) Internal Server Error" + (err.message && `: ${err.message}`),
  });
  return c.json(errorResponseBody, 500);
});

/**
 * Setup OpenAPI doc and ui
 */
setupOpenapi(app as OpenAPIHono);

export default app;

export type AppType = typeof app;

export const openAPIRegistry = (app as OpenAPIHono).openAPIRegistry;
