import { createRouter } from "@/lib/utils/createRouter";
import { categoryRoute } from "@/routes/category.route";
import { versionRoute } from "@/routes/version.route";

export const v1Router = createRouter()
  .basePath("/api/v1")
  .route("/", versionRoute)
  .route("/", categoryRoute);
