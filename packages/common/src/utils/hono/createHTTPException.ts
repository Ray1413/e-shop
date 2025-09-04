import { HTTPException } from "hono/http-exception";
import type { ContentfulStatusCode } from "hono/utils/http-status";
import type { TErrorResponseSchema } from "../_common.schema";
import { createErrorResponse } from "../createErrorResponse";

export const createHTTPException = (
  errorResponseBody: TErrorResponseSchema,
  status: ContentfulStatusCode = 500,
) => {
  const errorResponse = createErrorResponse(errorResponseBody, status);

  return new HTTPException(status, { res: errorResponse });
};
