//- src/app/(admin)/tvs/page.tsx

"use client"

import { useCurl } from "@/lib/api"
import { ReqTvFilter, RespTvList } from "./interface"
import { Suspense, useEffect, useState, useSyncExternalStore } from "react"
import { useQueries } from "@tanstack/react-query"
import { AppHeader, AppMain } from "@/components/core/app-layout"
import { DataError, DataTable } from "@/components/core/data-table/table"
import {
  DataTableFilterProps,
  DataTableViewMode,
} from "@/components/core/data-table/interface"
import { GetTvFilter, GetTvList } from "./query"
import { Columns } from "./column"
import { TvGrid } from "./grid"
import { GetDataTableFilter, useDataTableApply } from "./filter"

const breadcrumbItems = [
  { label: "TV Shows" },
]

const viewModeStorageKey = "tvs:view-mode"
const viewModeListeners = new Set<() => void>()

const readStoredViewMode = (): DataTableViewMode => {
  try {
    const saved = localStorage.getItem(viewModeStorageKey)
    return saved === "grid" || saved === "list" ? saved : "list"
  } catch {
    return "list"
  }
}

const subscribeViewMode = (onStoreChange: () => void) => {
  viewModeListeners.add(onStoreChange)
  return () => {
    viewModeListeners.delete(onStoreChange)
  }
}

const storeViewMode = (mode: DataTableViewMode) => {
  try {
    localStorage.setItem(viewModeStorageKey, mode)
  } catch {
    // ignore storage errors
  }
  viewModeListeners.forEach((listener) => listener())
}

const TvContent = () => {
  const [appliedFilter, setAppliedFilter] = useState<ReqTvFilter>({})
  const viewMode = useSyncExternalStore<DataTableViewMode>(
    subscribeViewMode,
    readStoredViewMode,
    () => "list",
  )

  const {
    search,
    setSearch,
    debouncedSearch,
    setDebouncedSearch,
    page,
    setPage,
  } = useCurl()
  const limit = viewMode === "grid" ? 40 : 20

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search)
      setPage(1)
    }, 1000)
    return () => clearTimeout(handler)
  }, [search, setDebouncedSearch, setPage])

  useEffect(() => {
    setPage(1)
  }, [viewMode, setPage])

  const queries = useQueries({
    queries: [
      {
        queryFn: () => GetTvFilter(),
        queryKey: ["tvs", "filters"],
        refetchOnWindowFocus: false,
      },
      {
        queryFn: () => GetTvList({
          page,
          limit,
          search: debouncedSearch,
          filters: appliedFilter,
        }),
        queryKey: [
          "tvs",
          "lists",
          page,
          limit,
          debouncedSearch,
          JSON.stringify(appliedFilter),
        ],
        refetchOnWindowFocus: false,
      },
    ],
  })

  const [queryTvFilter, queryTvList] = queries
  const isLoading = queryTvList.isLoading || queryTvList.isFetching
  const isError = queryTvList.error
  const records = queryTvList.data?.records || []
  const pagination = queryTvList.data?.pagination

  const handleListSearchFilterApply = useDataTableApply({
    search,
    limit,
    setSearch,
    setPage,
    setDebouncedSearch,
    setAppliedFilter,
  })

  const ManageTvFilter: DataTableFilterProps = GetDataTableFilter({
    genre: queryTvFilter.data?.record?.genre || [],
    isLoading: queryTvFilter.isLoading,
  })

  return (
    <>
      <AppHeader breadcrumbItems={breadcrumbItems} />

      <AppMain>
        {isError ? (
          <DataError />
        ) : (
          <DataTable<RespTvList>
            columns={Columns}
            data={records}
            isLoading={isLoading}
            emptyMessage="Belum ada data."
            search={{
              searchValue: search,
              setSearch: setSearch,
              setPage: setPage,
              isLoading: isLoading,
            }}
            filters={ManageTvFilter}
            onApply={handleListSearchFilterApply}
            viewMode={viewMode}
            onViewModeChange={storeViewMode}
            renderGrid={(rows, gridLoading) => (
              <TvGrid
                data={rows}
                isLoading={gridLoading}
                emptyMessage="Belum ada data."
              />
            )}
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

const TvPage = () => {
  return (
    <Suspense fallback={null}>
      <TvContent />
    </Suspense>
  )
}

export default TvPage
