//- src/app/(admin)/genres/page.tsx

"use client"

import { useCurl } from "@/lib/api"
import { RespGenreList } from "./interface"
import { Suspense, useEffect } from "react"
import { useQuery } from "@tanstack/react-query"
import { AppHeader, AppMain } from "@/components/core/app-layout"
import { DataError, DataTable } from "@/components/core/data-table/table"
import { GetGenreList } from "./query"
import { Columns } from "./column"

const breadcrumbItems = [
  { label: "Genres" },
]

const GenreContent = () => {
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

  const queryGenreList = useQuery({
    queryFn: () => GetGenreList({
      page,
      limit,
      search: debouncedSearch,
    }),
    queryKey: [
      "genres",
      "lists",
      page,
      limit,
      debouncedSearch,
    ],
    refetchOnWindowFocus: false,
  })

  const isLoading = queryGenreList.isLoading || queryGenreList.isFetching
  const isError = queryGenreList.error
  const records = queryGenreList.data?.records || []
  const pagination = queryGenreList.data?.pagination

  return (
    <>
      <AppHeader breadcrumbItems={breadcrumbItems} />

      <AppMain>
        {isError ? (
          <DataError />
        ) : (
          <DataTable<RespGenreList>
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

const GenrePage = () => {
  return (
    <Suspense fallback={null}>
      <GenreContent />
    </Suspense>
  )
}

export default GenrePage
