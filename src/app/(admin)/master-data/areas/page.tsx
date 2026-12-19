//- src/app/(admin)/master-data/areas/page.tsx

"use client"

import { useCurl } from "@/lib/api"
import { Suspense, useEffect } from "react"
import { useQueries } from "@tanstack/react-query"
import { AppHeader, AppMain } from "@/components/core/app-layout"
import { DataError, DataTable } from "@/components/core/data-table/table"
import { GetListArea } from "./query"
import { Columns } from "./column"
import { RespListArea } from "./interface"

const breadcrumbItems = [
  { label: "Data Master" },
  { label: "Area" },
]

const ContentArea = () => {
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
        queryFn: () => GetListArea({
          page,
          limit,
          search: debouncedSearch,
        }),
        queryKey: [
          "areas",
          "list",
          page,
          limit,
          debouncedSearch,
        ],
        refetchOnWindowFocus: false,
      },
    ],
  })

  const [queryListArea] = queries
  const isLoading = queryListArea.isLoading || queryListArea.isFetching
  const isError = queryListArea.error
  const records = queryListArea.data?.records || []
  const pagination = queryListArea.data?.pagination

  return (
    <>
      <AppHeader breadcrumbItems={breadcrumbItems} />

      <AppMain>
        {isError ? (
          <DataError />
        ) : (
          <DataTable<RespListArea>
            columns={Columns}
            data={records}
            isLoading={isLoading}
            emptyMessage="Data not found."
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

const PageArea = () => {
  return (
    <Suspense fallback={null}>
      <ContentArea />
    </Suspense>
  )
}

export default PageArea
