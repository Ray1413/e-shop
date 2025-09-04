import createClient, { type Middleware } from "openapi-fetch";
import type { paths } from "@internal/generated/api-product/openapi/openapi-schema.js";
import { createErrorResponse } from "./createErrorResponse";

export const errorMiddleware: Middleware = {
  async onError({ error }) {
    console.dir(error, { depth: null });

    const errorMsg = "(errorMiddleware.onError) " + String(error);

    return createErrorResponse(
      {
        code: "400",
        message: errorMsg,
      },
      400,
    );
  },
};

export const createProductClient = (baseUrl: string) => {
  const productClient = createClient<paths>({ baseUrl });
  productClient.use(errorMiddleware);
  return productClient;
};
