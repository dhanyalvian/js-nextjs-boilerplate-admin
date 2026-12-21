//- src/app/(admin)/movies/filter.tsx

import { DataTableFilterProps } from "@/components/core/data-table/interface"
import { DropdownResp } from "@/types/response"
import { LayerIcon } from "@hugeicons/core-free-icons"
import { useListSearchFilterApply } from "@/components/core/data-table/filters"
import { GetMovieList } from "./query"
import { ReqMovieFilter } from "./interface"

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
  setAppliedFilter: (filters: ReqMovieFilter) => void,
}
export const useDataTableApply = ({
  search,
  limit,
  setSearch,
  setPage,
  setDebouncedSearch,
  setAppliedFilter,
}: UseDataTableApplyProps) => {
  return useListSearchFilterApply<ReqMovieFilter>({
    queryKeyBase: ["movies", "lists"],
    search,
    limit,
    setSearch,
    setPage,
    setDebouncedSearch,
    setAppliedFilter,
    buildFilters: (filters) => {
      const nextFilters: ReqMovieFilter = {}
      if (filters.genre?.length) nextFilters.genre = filters.genre
      return nextFilters
    },
    fetchList: GetMovieList,
    errorMessage: "Failed to load data.",
  })
}
