//- src/app/(admin)/peoples/page.tsx

"use client"

import { useCurl } from "@/lib/api"
import { ReqPeopleFilter, RespPeopleList } from "./interface"
import { Suspense, useEffect, useState, useSyncExternalStore } from "react"
import { useQueries } from "@tanstack/react-query"
import { AppHeader, AppMain } from "@/components/core/app-layout"
import { DataError, DataTable } from "@/components/core/data-table/table"
import {
  DataTableFilterProps,
  DataTableViewMode,
} from "@/components/core/data-table/interface"
import { GetPeopleFilter, GetPeopleList } from "./query"
import { Columns } from "./column"
import { PeopleGrid } from "./grid"
import { GetDataTableFilter, useDataTableApply } from "./filter"

const breadcrumbItems = [
  { label: "Peoples" },
]

const viewModeStorageKey = "peoples:view-mode"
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

const PeopleContent = () => {
  const [appliedFilter, setAppliedFilter] = useState<ReqPeopleFilter>({})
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
        queryFn: () => GetPeopleFilter(),
        queryKey: ["peoples", "filters"],
        refetchOnWindowFocus: false,
      },
      {
        queryFn: () => GetPeopleList({
          page,
          limit,
          search: debouncedSearch,
          filters: appliedFilter,
        }),
        queryKey: [
          "peoples",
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

  const [queryPeopleFilter, queryPeopleList] = queries
  const isLoading = queryPeopleList.isLoading || queryPeopleList.isFetching
  const isError = queryPeopleList.error
  const records = queryPeopleList.data?.records || []
  const pagination = queryPeopleList.data?.pagination

  const handleListSearchFilterApply = useDataTableApply({
    search,
    limit,
    setSearch,
    setPage,
    setDebouncedSearch,
    setAppliedFilter,
  })

  const ManagePeopleFilter: DataTableFilterProps = GetDataTableFilter({
    gender: queryPeopleFilter.data?.record?.gender || [],
    isLoading: queryPeopleFilter.isLoading,
  })

  return (
    <>
      <AppHeader breadcrumbItems={breadcrumbItems} />

      <AppMain>
        {isError ? (
          <DataError />
        ) : (
          <DataTable<RespPeopleList>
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
            filters={ManagePeopleFilter}
            onApply={handleListSearchFilterApply}
            viewMode={viewMode}
            onViewModeChange={storeViewMode}
            renderGrid={(rows, gridLoading) => (
              <PeopleGrid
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

const PeoplePage = () => {
  return (
    <Suspense fallback={null}>
      <PeopleContent />
    </Suspense>
  )
}

export default PeoplePage
