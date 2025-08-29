import { z } from "@hono/zod-openapi";

export const VersionInfoSchema = z
  .object({ version: z.string().openapi({ example: "0.0.0" }) })
  .openapi("VersionInfo");

export type TVersionInfoSchema = z.infer<typeof VersionInfoSchema>;
