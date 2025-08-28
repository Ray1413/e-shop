import type { OpenAPIHono, RouteConfig, RouteHandler } from "@hono/zod-openapi";
import type { Schema } from "hono";

export interface AppBindings {}

export type AppRouteHandler<R extends RouteConfig> = RouteHandler<R, AppBindings>;
