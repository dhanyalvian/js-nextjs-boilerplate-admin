//- src/app/(admin)/master-data/teams/filter.tsx

import { DataTableFilterProps } from "@/components/core/data-table/interface"
import { DropdownResp } from "@/types/response"
import { ChampionIcon, RacingFlagIcon } from "@hugeicons/core-free-icons"
import { useListSearchFilterApply } from "@/components/core/data-table/filters"
import { GetTeamList } from "./query"
import { ReqTeamFilter } from "./interface"

interface GetDataTableFilterProps {
  area: DropdownResp[],
  competition: DropdownResp[],
  isLoading: boolean,
}
export const GetDataTableFilter = ({
  area,
  competition,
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
    {
      type: "checkbox",
      id: "competition",
      label: "Competition",
      options: competition,
      isLoading: isLoading,
      icon: ChampionIcon,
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
  setAppliedFilter: (filters: ReqTeamFilter) => void,
}
export const useDataTableApply = ({
  search,
  limit,
  setSearch,
  setPage,
  setDebouncedSearch,
  setAppliedFilter,
}: UseDataTableApplyProps) => {
  return useListSearchFilterApply<ReqTeamFilter>({
    queryKeyBase: ["manages", "product", "list"],
    search,
    limit,
    setSearch,
    setPage,
    setDebouncedSearch,
    setAppliedFilter,
    buildFilters: (filters) => {
      const nextFilters: ReqTeamFilter = {}
      if (filters.area?.length) nextFilters.area = filters.area
      if (filters.competition?.length) nextFilters.competition = filters.competition
      return nextFilters
    },
    fetchList: GetTeamList,
    errorMessage: "Failed to load data.",
  })
}
