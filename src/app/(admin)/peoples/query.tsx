//- src/app/(admin)/peoples/query.tsx

import { ApiInternal, GetListParams, GetQueryParams } from "@/lib/api"
import { ApiResp } from "@/types/response"
import {
  ReqPeopleFilter,
  RespPeopleFilter,
  RespPeopleList,
} from "./interface"
import { ScrollToTop } from "@/lib/scroll"

const endpoint = "peoples"

export const GetPeopleFilter = async (): Promise<ApiResp<RespPeopleFilter>> => {
  const data = await ApiInternal(`/${endpoint}/filters`)
  return data
}

export const GetPeopleList = async ({
  page, limit, search, filters,
}: GetListParams<ReqPeopleFilter>): Promise<ApiResp<RespPeopleList>> => {
  const params = GetQueryParams<ReqPeopleFilter>({ page, limit, search, filters })
  const data = await ApiInternal(`/${endpoint}?${params}`)
  ScrollToTop()

  return data
}
