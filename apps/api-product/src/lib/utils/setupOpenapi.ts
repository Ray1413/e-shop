import type { OpenAPIObjectConfig } from "@asteasolutions/zod-to-openapi/dist/v3.0/openapi-generator";
import { swaggerUI } from "@hono/swagger-ui";
import { OpenAPIHono } from "@hono/zod-openapi";
import { Scalar } from "@scalar/hono-api-reference";

export const OPENAPI_DOC_URL = "/openapi/doc";

export const OPENAPI_UI_PATH = "/openapi/swagger-ui";

export const OPENAPI_SCALAR_PATH = "/openapi/scalar";

export const openapiConfig: OpenAPIObjectConfig = {
  openapi: "3.0.0",
  info: {
    version: process.env.APP_VERSION_SHORT,
    title: "api-product docs",
  },
};

/**
 * Setup OpenAPI doc and ui
 */
export const setupOpenapi = (app: OpenAPIHono) => {
  return app
    .doc(OPENAPI_DOC_URL, openapiConfig)
    .get(OPENAPI_UI_PATH, swaggerUI({ url: OPENAPI_DOC_URL }))
    .get(
      OPENAPI_SCALAR_PATH,
      Scalar({
        layout: "modern",
        url: OPENAPI_DOC_URL,
        defaultHttpClient: {
          targetKey: "js",
          clientKey: "fetch",
        },
      }),
    );
};
