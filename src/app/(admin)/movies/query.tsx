//- src/app/(admin)/movies/query.tsx

import { ApiInternal, GetListParams, GetQueryParams } from "@/lib/api"
import { ApiResp } from "@/types/response"
import {
  ReqMovieFilter,
  RespMovieFilter,
  RespMovieList,
} from "./interface"
import { ScrollToTop } from "@/lib/scroll"

const endpoint = "movies"

export const GetMovieFilter = async (): Promise<ApiResp<RespMovieFilter>> => {
  const data = await ApiInternal(`/${endpoint}/filters`)
  return data
}

export const GetMovieList = async ({
  page, limit, search, filters,
}: GetListParams<ReqMovieFilter>): Promise<ApiResp<RespMovieList>> => {
  const params = GetQueryParams<ReqMovieFilter>({ page, limit, search, filters })
  const data = await ApiInternal(`/${endpoint}?${params}`)
  ScrollToTop()

  return data
}
