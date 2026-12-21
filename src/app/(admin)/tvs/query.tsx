//- src/app/(admin)/tvs/query.tsx

import { ApiInternal, GetListParams, GetQueryParams } from "@/lib/api"
import { ApiResp } from "@/types/response"
import {
  ReqTvFilter,
  RespTvFilter,
  RespTvList,
} from "./interface"
import { ScrollToTop } from "@/lib/scroll"

const endpoint = "tvs"

export const GetTvFilter = async (): Promise<ApiResp<RespTvFilter>> => {
  const data = await ApiInternal(`/${endpoint}/filters`)
  return data
}

export const GetTvList = async ({
  page, limit, search, filters,
}: GetListParams<ReqTvFilter>): Promise<ApiResp<RespTvList>> => {
  const params = GetQueryParams<ReqTvFilter>({ page, limit, search, filters })
  const data = await ApiInternal(`/${endpoint}?${params}`)
  ScrollToTop()

  return data
}
