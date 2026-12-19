//- src/app/(admin)/master-data/competitions/page.tsx

"use client"

import { useCurl } from "@/lib/api"
import { ReqCompetitionFilter, RespCompetitionList } from "./interface"
import { Suspense, useEffect, useState } from "react"
import { useQueries } from "@tanstack/react-query"
import { AppHeader, AppMain } from "@/components/core/app-layout"
import { DataError, DataTable } from "@/components/core/data-table/table"
import { DataTableFilterProps } from "@/components/core/data-table/interface"
import { GetCompetitionFilter, GetCompetitionList } from "./query"
import { Columns } from "./column"
import { GetDataTableFilter, useDataTableApply } from "./filter"

const breadcrumbItems = [
  { label: "Data Master" },
  { label: "Kompetisi" },
]

const CompetitionContent = () => {
  const [appliedFilter, setAppliedFilter] = useState<ReqCompetitionFilter>({})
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
        queryFn: () => GetCompetitionFilter(),
        queryKey: ["competitions", "filter"],
        refetchOnWindowFocus: false,
      },
      {
        queryFn: () => GetCompetitionList({
          page,
          limit,
          search: debouncedSearch,
          filters: appliedFilter,
        }),
        queryKey: [
          "competitions",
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

  const [queryCompetitionFilter, queryCompetitionList] = queries
  const isLoading = queryCompetitionList.isLoading || queryCompetitionList.isFetching
  const isError = queryCompetitionList.error
  const records = queryCompetitionList.data?.records || []
  const pagination = queryCompetitionList.data?.pagination

  const handleListSearchFilterApply = useDataTableApply({
    search,
    limit,
    setSearch,
    setPage,
    setDebouncedSearch,
    setAppliedFilter,
  })

  const ManageCompetitionFilter: DataTableFilterProps = GetDataTableFilter({
    area: queryCompetitionFilter.data?.record?.area || [],
    isLoading: queryCompetitionFilter.isLoading,
  })

  return (
    <>
      <AppHeader breadcrumbItems={breadcrumbItems} />

      <AppMain>
        {isError ? (
          <DataError />
        ) : (
          <DataTable<RespCompetitionList>
            columns={Columns}
            data={records}
            isLoading={isLoading}
            emptyMessage="No data found."
            search={{
              searchValue: search,
              setSearch: setSearch,
              setPage: setPage,
              isLoading: isLoading,
            }}
            filters={ManageCompetitionFilter}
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

const CompetitionPage = () => {
  return (
    <Suspense fallback={null}>
      <CompetitionContent />
    </Suspense>
  )
}

export default CompetitionPage
