//- src/app/(admin)/master-data/teams/interface.ts

import { DropdownResp } from "@/types/response";

export interface ReqTeamFilter {
  area?: string[],
  competition?: string[],
}

export interface RespTeamFilter {
  area: DropdownResp[],
  competition: DropdownResp[],
}

export interface RespTeamList {
  id: number,
  name: string,
  shortName: string,
  tla: string,
  crest?: string,
  address: string,
  website?: string,
  founded: number,
  clubColors: string,
  venue: string,
}
