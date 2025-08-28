import React from "react";
import type { Route } from "./+types/_app-layout.personal-care-and-health.($category)";
import productListLoader from "@/lib/.server/loaders/product-list.loader";
import { ProductList } from "@/components/product";

export async function loader({ request }: Route.LoaderArgs) {
  const productData = await productListLoader(request);
  return {
    ...productData,
  };
}

export type Loader = typeof loader;

export default function PersonalCareCategory({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      <ProductList pagination={loaderData.pagination} list={loaderData.list} />
    </div>
  );
}
