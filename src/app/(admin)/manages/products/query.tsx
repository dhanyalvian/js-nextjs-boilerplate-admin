//- src/app/(admin)/manages/products/query.tsx

import { ApiInternal, GetListParams, GetQueryParams } from "@/lib/api"
import { ApiResp } from "@/types/response"
import {
  ReqManageProductFilter,
  RespManageProductFilter,
  RespManageProductList,
} from "./interface"
import { ScrollToTop } from "@/lib/scroll"

const endpoint = "products"

export const GetManageProductFilter = async (): Promise<ApiResp<RespManageProductFilter>> => {
  const data = await ApiInternal(`/${endpoint}/filters`)
  return data
}

export const GetManageProductList = async ({
  page, limit, search, filters,
}: GetListParams<ReqManageProductFilter>): Promise<ApiResp<RespManageProductList>> => {
  const params = GetQueryParams<ReqManageProductFilter>({ page, limit, search, filters })
  const data = await ApiInternal(`/${endpoint}?${params}`)
  ScrollToTop()

  return data
}
