//- src/app/(admin)/manages/recipes/page.tsx

"use client"

import { useCurl } from "@/lib/api"
import { ReqManageRecipeFilter, RespManageRecipeList } from "./interface"
import { Suspense, useEffect, useState, useSyncExternalStore } from "react"
import { useQueries } from "@tanstack/react-query"
import { AppHeader, AppMain } from "@/components/core/app-layout"
import { DataError, DataTable } from "@/components/core/data-table/table"
import {
  DataTableFilterProps,
  DataTableViewMode,
} from "@/components/core/data-table/interface"
import { GetManageRecipeFilter, GetManageRecipeList } from "./query"
import { Columns } from "./column"
import { ManageRecipeGrid } from "./grid"
import { GetDataTableFilter, useDataTableApply } from "./filter"

const breadcrumbItems = [
  { label: "Manages" },
  { label: "Recipe" },
]

const viewModeStorageKey = "manages-recipes:view-mode"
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

const ManageRecipeContent = () => {
  const [appliedFilter, setAppliedFilter] = useState<ReqManageRecipeFilter>({})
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
        queryFn: () => GetManageRecipeFilter(),
        queryKey: ["manages", "recipes", "filters"],
        refetchOnWindowFocus: false,
      },
      {
        queryFn: () => GetManageRecipeList({
          page,
          limit,
          search: debouncedSearch,
          filters: appliedFilter,
        }),
        queryKey: [
          "manages",
          "recipes",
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

  const [queryManageRecipeFilter, queryManageRecipeList] = queries
  const isLoading = queryManageRecipeList.isLoading || queryManageRecipeList.isFetching
  const isError = queryManageRecipeList.error
  const records = queryManageRecipeList.data?.records || []
  const pagination = queryManageRecipeList.data?.pagination

  const handleListSearchFilterApply = useDataTableApply({
    search,
    limit,
    setSearch,
    setPage,
    setDebouncedSearch,
    setAppliedFilter,
  })

  const ManageManageRecipeFilter: DataTableFilterProps = GetDataTableFilter({
    cuisine: queryManageRecipeFilter.data?.record?.cuisine || [],
    difficulty: queryManageRecipeFilter.data?.record?.difficulty || [],
    mealType: queryManageRecipeFilter.data?.record?.mealType || [],
    isLoading: queryManageRecipeFilter.isLoading,
  })

  return (
    <>
      <AppHeader breadcrumbItems={breadcrumbItems} />

      <AppMain>
        {isError ? (
          <DataError />
        ) : (
          <DataTable<RespManageRecipeList>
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
            filters={ManageManageRecipeFilter}
            onApply={handleListSearchFilterApply}
            viewMode={viewMode}
            onViewModeChange={storeViewMode}
            renderGrid={(rows, gridLoading) => (
              <ManageRecipeGrid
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

const ManageRecipePage = () => {
  return (
    <Suspense fallback={null}>
      <ManageRecipeContent />
    </Suspense>
  )
}

export default ManageRecipePage
