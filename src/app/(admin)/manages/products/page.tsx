//- src/app/(admin)/manages/products/page.tsx

"use client"

import { useCurl } from "@/lib/api"
import { ReqManageProductFilter, RespManageProductList } from "./interface"
import { Suspense, useEffect, useState, useSyncExternalStore } from "react"
import { useQueries } from "@tanstack/react-query"
import { AppHeader, AppMain } from "@/components/core/app-layout"
import { DataError, DataTable } from "@/components/core/data-table/table"
import {
  DataTableFilterProps,
  DataTableViewMode,
} from "@/components/core/data-table/interface"
import { GetManageProductFilter, GetManageProductList } from "./query"
import { Columns } from "./column"
import { ManageProductGrid } from "./grid"
import { GetDataTableFilter, useDataTableApply } from "./filter"

const breadcrumbItems = [
  { label: "Manages" },
  { label: "Product" },
]

const viewModeStorageKey = "manages-products:view-mode"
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

const ManageProductContent = () => {
  const [appliedFilter, setAppliedFilter] = useState<ReqManageProductFilter>({})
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
        queryFn: () => GetManageProductFilter(),
        queryKey: ["manages", "products", "filters"],
        refetchOnWindowFocus: false,
      },
      {
        queryFn: () => GetManageProductList({
          page,
          limit,
          search: debouncedSearch,
          filters: appliedFilter,
        }),
        queryKey: [
          "manages",
          "products",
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

  const [queryManageProductFilter, queryManageProductList] = queries
  const isLoading = queryManageProductList.isLoading || queryManageProductList.isFetching
  const isError = queryManageProductList.error
  const records = queryManageProductList.data?.records || []
  const pagination = queryManageProductList.data?.pagination

  const handleListSearchFilterApply = useDataTableApply({
    search,
    limit,
    setSearch,
    setPage,
    setDebouncedSearch,
    setAppliedFilter,
  })

  const ManageManageProductFilter: DataTableFilterProps = GetDataTableFilter({
    brand: queryManageProductFilter.data?.record?.brand || [],
    category: queryManageProductFilter.data?.record?.category || [],
    isLoading: queryManageProductFilter.isLoading,
  })

  return (
    <>
      <AppHeader breadcrumbItems={breadcrumbItems} />

      <AppMain>
        {isError ? (
          <DataError />
        ) : (
          <DataTable<RespManageProductList>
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
            filters={ManageManageProductFilter}
            onApply={handleListSearchFilterApply}
            viewMode={viewMode}
            onViewModeChange={storeViewMode}
            renderGrid={(rows, gridLoading) => (
              <ManageProductGrid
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

const ManageProductPage = () => {
  return (
    <Suspense fallback={null}>
      <ManageProductContent />
    </Suspense>
  )
}

export default ManageProductPage
