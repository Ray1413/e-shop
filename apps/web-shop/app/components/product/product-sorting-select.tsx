import React from "react";
import { useNavigation, useSearchParams } from "react-router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/shadcn/ui/select";
import {
  defaultSortField,
  defaultSortOrder,
  type TPaginationResponseSchema,
} from "@internal/common/api-product/schemas/pagination.schema.js";

export type ProductSortingSelectProps = {
  pagination: TPaginationResponseSchema;
};

const defaultSortValue = `${defaultSortField}.${defaultSortOrder}`;

export default function ProductSortingSelect({ pagination }: ProductSortingSelectProps) {
  let navigation = useNavigation();
  const [, setSearchParams] = useSearchParams();
  const navigatingSearchParams = new URLSearchParams(navigation.location?.search);
  const navigatingSortValue =
    navigatingSearchParams.get("orderBy") || (navigation.location && defaultSortValue);

  const { sortField = defaultSortField, sortOrder = defaultSortOrder } = pagination || {};
  const sortValue = `${sortField}.${sortOrder}`;

  return (
    <div className="pt-2 pb-1 flex items-center gap-4 h-fit">
      <span>排序: </span>
      <Select
        defaultValue={sortValue}
        value={navigatingSortValue || sortValue}
        onValueChange={(value) => {
          setSearchParams(
            (searchParams) => {
              if (value == defaultSortValue) {
                searchParams.delete("orderBy");
              } else {
                searchParams.set("orderBy", value);
              }
              return searchParams;
            },
            { preventScrollReset: true },
          );
        }}
      >
        <SelectTrigger className="min-w-30">
          <SelectValue placeholder="" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={defaultSortValue}>預設</SelectItem>
          <SelectItem value="price.desc">價錢 (高至低)</SelectItem>
          <SelectItem value="price.asc">價錢 (低至高)</SelectItem>
          <SelectItem value="averageRating.desc">評價 (高至低)</SelectItem>
          <SelectItem value="averageRating.asc">評價 (低至高)</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
