//- src/app/(admin)/master-data/teams/page.tsx

"use client"

import { useCurl } from "@/lib/api"
import { ReqTeamFilter, RespTeamList } from "./interface"
import { Suspense, useEffect, useState } from "react"
import { useQueries } from "@tanstack/react-query"
import { AppHeader, AppMain } from "@/components/core/app-layout"
import { DataError, DataTable } from "@/components/core/data-table/table"
import { DataTableFilterProps } from "@/components/core/data-table/interface"
import { GetTeamFilter, GetTeamList } from "./query"
import { Columns } from "./column"
import { GetDataTableFilter, useDataTableApply } from "./filter"

const breadcrumbItems = [
  { label: "Manages" },
  { label: "Team" },
]

const TeamContent = () => {
  const [appliedFilter, setAppliedFilter] = useState<ReqTeamFilter>({})
  const {
    search,
    setSearch,
    debouncedSearch,
    setDebouncedSearch,
    limit,
    page,
    setPage,
  } = useCurl()

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1)
    }, 1000)
    return () => clearTimeout(handler)
  }, [search, setDebouncedSearch, setPage])

  const queries = useQueries({
    queries: [
      {
        queryFn: () => GetTeamFilter(),
        queryKey: ["manages", "products", "filter"],
        refetchOnWindowFocus: false,
      },
      {
        queryFn: () => GetTeamList({
          page,
          limit,
          search: debouncedSearch,
          filters: appliedFilter,
        }),
        queryKey: [
          "teams",
          "list",
          page,
          limit,
          debouncedSearch,
          JSON.stringify(appliedFilter),
        ],
        refetchOnWindowFocus: false,
      },
    ],
  })

  const [queryTeamFilter, queryTeamList] = queries
  const isLoading = queryTeamList.isLoading || queryTeamList.isFetching
  const isError = queryTeamList.error
  const records = queryTeamList.data?.records || []
  const pagination = queryTeamList.data?.pagination

  const handleListSearchFilterApply = useDataTableApply({
    search,
    limit,
    setSearch,
    setPage,
    setDebouncedSearch,
    setAppliedFilter,
  })

  const ManageTeamFilter: DataTableFilterProps = GetDataTableFilter({
    area: queryTeamFilter.data?.record?.area || [],
    competition: queryTeamFilter.data?.record?.competition || [],
    isLoading: queryTeamFilter.isLoading,
  })

  return (
    <>
      <AppHeader breadcrumbItems={breadcrumbItems} />

      <AppMain>
        {isError ? (
          <DataError />
        ) : (
          <DataTable<RespTeamList>
            columns={Columns}
            data={records}
            isLoading={isLoading}
            emptyMessage="Belum ada kategori."
            search={{
              searchValue: search,
              setSearch: setSearch,
              setPage: setPage,
              isLoading: isLoading,
            }}
            filters={ManageTeamFilter}
            onApply={handleListSearchFilterApply}
            pagination={{
              limit: limit,
              totalRecord: pagination?.totalRecord || 0,
              totalPage: pagination?.totalPage || 0,
              currentPage: page,
              setPage: setPage,
            }}
          />
        )}
      </AppMain>
    </>
  )
}

const TeamPage = () => {
  return (
    <Suspense fallback={null}>
      <TeamContent />
    </Suspense>
  )
}

export default TeamPage
