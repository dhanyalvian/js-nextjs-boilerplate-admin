//- src/app/(admin)/master-data/teams/query.tsx

import { ApiInternal, GetListParams, GetQueryParams } from "@/lib/api"
import { ApiResp } from "@/types/response"
import {
  ReqTeamFilter,
  RespTeamFilter,
  RespTeamList,
} from "./interface"
import { ScrollToTop } from "@/lib/scroll"

export const GetTeamFilter = async (): Promise<ApiResp<RespTeamFilter>> => {
  const data = await ApiInternal("/teams/filters")
  return data
}

export const GetTeamList = async ({
  page, limit, search, filters,
}: GetListParams<ReqTeamFilter>): Promise<ApiResp<RespTeamList>> => {
  const params = GetQueryParams<ReqTeamFilter>({ page, limit, search, filters })
  const data = await ApiInternal(`/teams?${params}`)
  ScrollToTop()

  return data
}
