//- src/app/(admin)/master-data/competitions/filter.tsx

import { DataTableFilterProps } from "@/components/core/data-table/interface"
import { DropdownResp } from "@/types/response"
import { RacingFlagIcon } from "@hugeicons/core-free-icons"
import { useListSearchFilterApply } from "@/components/core/data-table/filters"
import { GetCompetitionList } from "./query"
import { ReqCompetitionFilter } from "./interface"

interface GetDataTableFilterProps {
  area: DropdownResp[],
  isLoading: boolean,
}
export const GetDataTableFilter = ({
  area,
  isLoading,
}: GetDataTableFilterProps): DataTableFilterProps => {
  return [
    {
      type: "checkbox",
      id: "area",
      label: "Area",
      options: area,
      isLoading: isLoading,
      icon: RacingFlagIcon,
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
  setAppliedFilter: (filters: ReqCompetitionFilter) => void,
}
export const useDataTableApply = ({
  search,
  limit,
  setSearch,
  setPage,
  setDebouncedSearch,
  setAppliedFilter,
}: UseDataTableApplyProps) => {
  return useListSearchFilterApply<ReqCompetitionFilter>({
    queryKeyBase: ["competitions", "list"],
    search,
    limit,
    setSearch,
    setPage,
    setDebouncedSearch,
    setAppliedFilter,
    buildFilters: (filters) => {
      const nextFilters: ReqCompetitionFilter = {}
      if (filters.area?.length) nextFilters.area = filters.area
      return nextFilters
    },
    fetchList: GetCompetitionList,
    errorMessage: "Failed to load data.",
  })
}
