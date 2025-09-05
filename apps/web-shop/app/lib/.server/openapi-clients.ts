import { createProductClient } from "@internal/common/utils/openapi-clients.js";

export const productClient = createProductClient(import.meta.env.VITE_API_PRODUCT_URL || "");
