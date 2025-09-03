import { z } from "@hono/zod-openapi";

export const categoryCodeSchema = z.string().openapi({
  param: {
    examples: {
      supermarket: {
        description: "Supermarket categories",
        value: "AA11000000000",
      },
      "personal-care-and-health": {
        description: "Personal care and health categories",
        value: "AA13000000000",
      },
    },
  },
});
