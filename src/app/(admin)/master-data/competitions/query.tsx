//- src/app/(admin)/master-data/competitions/query.tsx

import { ApiInternal, GetListParams, GetQueryParams } from "@/lib/api"
import { ApiResp } from "@/types/response"
import {
  ReqCompetitionFilter,
  RespCompetitionFilter,
  RespCompetitionList,
} from "./interface"
import { ScrollToTop } from "@/lib/scroll"

export const GetCompetitionFilter = async (): Promise<ApiResp<RespCompetitionFilter>> => {
  const data = await ApiInternal("/competitions/filters")
  return data
}

export const GetCompetitionList = async ({
  page, limit, search, filters,
}: GetListParams<ReqCompetitionFilter>): Promise<ApiResp<RespCompetitionList>> => {
  const params = GetQueryParams<ReqCompetitionFilter>({ page, limit, search, filters })
  const data = await ApiInternal(`/competitions?${params}`)
  ScrollToTop()

  return data
}
