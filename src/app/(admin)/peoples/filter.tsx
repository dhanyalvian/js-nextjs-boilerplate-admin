//- src/app/(admin)/peoples/filter.tsx

import { DataTableFilterProps } from "@/components/core/data-table/interface"
import { DropdownResp } from "@/types/response"
import { LayerIcon } from "@hugeicons/core-free-icons"
import { useListSearchFilterApply } from "@/components/core/data-table/filters"
import { GetPeopleList } from "./query"
import { ReqPeopleFilter } from "./interface"

interface GetDataTableFilterProps {
  gender: DropdownResp[],
  isLoading: boolean,
}
export const GetDataTableFilter = ({
  gender,
  isLoading,
}: GetDataTableFilterProps): DataTableFilterProps => {
  return [
    {
      type: "checkbox",
      id: "gender",
      label: "Gender",
      options: gender,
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
  setAppliedFilter: (filters: ReqPeopleFilter) => void,
}
export const useDataTableApply = ({
  search,
  limit,
  setSearch,
  setPage,
  setDebouncedSearch,
  setAppliedFilter,
}: UseDataTableApplyProps) => {
  return useListSearchFilterApply<ReqPeopleFilter>({
    queryKeyBase: ["peoples", "lists"],
    search,
    limit,
    setSearch,
    setPage,
    setDebouncedSearch,
    setAppliedFilter,
    buildFilters: (filters) => {
      const nextFilters: ReqPeopleFilter = {}
      if (filters.gender?.length) nextFilters.gender = filters.gender
      return nextFilters
    },
    fetchList: GetPeopleList,
    errorMessage: "Failed to load data.",
  })
}
