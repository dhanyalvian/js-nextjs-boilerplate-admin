//- src/app/(admin)/genres/query.tsx

import { ApiInternal, GetQueryParams } from "@/lib/api"
import { ApiResp } from "@/types/response"
import { RespGenreList } from "./interface"
import { ScrollToTop } from "@/lib/scroll"

const endpoint = "genres"

interface GetGenreListParams {
  page?: number,
  limit?: number,
  search?: string,
}

export const GetGenreList = async ({
  page, limit, search,
}: GetGenreListParams): Promise<ApiResp<RespGenreList>> => {
  const params = GetQueryParams({ page, limit, search })
  const data = await ApiInternal(`/${endpoint}?${params}`)
  ScrollToTop()

  return data
}
