//- src/app/(admin)/master-data/competitions/interface.ts

import { DropdownResp } from "@/types/response";

export interface ReqCompetitionFilter {
  area?: string[],
}

export interface RespCompetitionFilter {
  area: DropdownResp[],
}

export interface RespCompetitionList {
  id: number,
  name: string,
  code: string,
  type: string,
  emblem?: string,
  plan: string,
}
