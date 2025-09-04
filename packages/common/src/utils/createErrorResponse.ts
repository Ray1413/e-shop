import type { ContentfulStatusCode } from "hono/utils/http-status";
import type { TErrorResponseSchema } from "./_common.schema";

export const createErrorResponseBody = (errorResponseBody: TErrorResponseSchema) => {
  return errorResponseBody;
};

export const createErrorResponse = (
  errorResponseBody: TErrorResponseSchema,
  status: ContentfulStatusCode = 500,
) => {
  return new Response(JSON.stringify(errorResponseBody), {
    status,
    statusText: errorResponseBody.message,
  });
};
