//- src/app/(admin)/movies/page.tsx

"use client"

import { useCurl } from "@/lib/api"
import { ReqMovieFilter, RespMovieList } from "./interface"
import { Suspense, useEffect, useState, useSyncExternalStore } from "react"
import { useQueries } from "@tanstack/react-query"
import { AppHeader, AppMain } from "@/components/core/app-layout"
import { DataError, DataTable } from "@/components/core/data-table/table"
import {
  DataTableFilterProps,
  DataTableViewMode,
} from "@/components/core/data-table/interface"
import { GetMovieFilter, GetMovieList } from "./query"
import { Columns } from "./column"
import { MovieGrid } from "./grid"
import { GetDataTableFilter, useDataTableApply } from "./filter"

const breadcrumbItems = [
  { label: "Movies" },
]

const viewModeStorageKey = "movies:view-mode"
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

const MovieContent = () => {
  const [appliedFilter, setAppliedFilter] = useState<ReqMovieFilter>({})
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
        queryFn: () => GetMovieFilter(),
        queryKey: ["movies", "filters"],
        refetchOnWindowFocus: false,
      },
      {
        queryFn: () => GetMovieList({
          page,
          limit,
          search: debouncedSearch,
          filters: appliedFilter,
        }),
        queryKey: [
          "movies",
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

  const [queryMovieFilter, queryMovieList] = queries
  const isLoading = queryMovieList.isLoading || queryMovieList.isFetching
  const isError = queryMovieList.error
  const records = queryMovieList.data?.records || []
  const pagination = queryMovieList.data?.pagination

  const handleListSearchFilterApply = useDataTableApply({
    search,
    limit,
    setSearch,
    setPage,
    setDebouncedSearch,
    setAppliedFilter,
  })

  const ManageMovieFilter: DataTableFilterProps = GetDataTableFilter({
    genre: queryMovieFilter.data?.record?.genre || [],
    isLoading: queryMovieFilter.isLoading,
  })

  return (
    <>
      <AppHeader breadcrumbItems={breadcrumbItems} />

      <AppMain>
        {isError ? (
          <DataError />
        ) : (
          <DataTable<RespMovieList>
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
            filters={ManageMovieFilter}
            onApply={handleListSearchFilterApply}
            viewMode={viewMode}
            onViewModeChange={storeViewMode}
            renderGrid={(rows, gridLoading) => (
              <MovieGrid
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

const MoviePage = () => {
  return (
    <Suspense fallback={null}>
      <MovieContent />
    </Suspense>
  )
}

export default MoviePage
