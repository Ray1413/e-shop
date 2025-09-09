import { createProductClient } from "@internal/common/utils/openapi-clients.js";

export const productClient = createProductClient(process.env.API_PRODUCT_URL || "");
