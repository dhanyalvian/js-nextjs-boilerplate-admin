//- src/app/(admin)/tvs/filter.tsx

import { DataTableFilterProps } from "@/components/core/data-table/interface"
import { DropdownResp } from "@/types/response"
import { LayerIcon } from "@hugeicons/core-free-icons"
import { useListSearchFilterApply } from "@/components/core/data-table/filters"
import { GetTvList } from "./query"
import { ReqTvFilter } from "./interface"

interface GetDataTableFilterProps {
  genre: DropdownResp[],
  isLoading: boolean,
}
export const GetDataTableFilter = ({
  genre,
  isLoading,
}: GetDataTableFilterProps): DataTableFilterProps => {
  return [
    {
      type: "dateRange",
      key: "releaseDate",
      label: "Release Date",
    },
    {
      type: "checkbox",
      id: "genre",
      label: "Genre",
      options: genre,
      isLoading: isLoading,
      icon: LayerIcon,
      searchable: true,
    },
  ]
}

interface UseDataTableApplyProps {
  search: string,
  limit: number,
  setSearch: (value: string) => void,
  setPage: (value: number) => void,
  setDebouncedSearch: (value: string) => void,
  setAppliedFilter: (filters: ReqTvFilter) => void,
}
export const useDataTableApply = ({
  search,
  limit,
  setSearch,
  setPage,
  setDebouncedSearch,
  setAppliedFilter,
}: UseDataTableApplyProps) => {
  return useListSearchFilterApply<ReqTvFilter>({
    queryKeyBase: ["tvs", "lists"],
    search,
    limit,
    setSearch,
    setPage,
    setDebouncedSearch,
    setAppliedFilter,
    buildFilters: (filters) => {
      const nextFilters: ReqTvFilter = {}
      if (filters.genre?.length) nextFilters.genre = filters.genre
      return nextFilters
    },
    fetchList: GetTvList,
    errorMessage: "Failed to load data.",
  })
}
