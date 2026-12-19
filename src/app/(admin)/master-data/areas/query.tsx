//- src/app/(admin)/master-data/areas/query.tsx

import { ApiInternal, GetListParams, GetQueryParams } from "@/lib/api"
import { ApiResp } from "@/types/response"
import { RespListArea } from "./interface"
import { ScrollToTop } from "@/lib/scroll"

export const GetListArea = async ({
  page, limit, search,
}: GetListParams<unknown>): Promise<ApiResp<RespListArea>> => {
  const params = GetQueryParams({ page, limit, search })
  const data = await ApiInternal(`/areas?${params}`)
  ScrollToTop()

  return data
}
