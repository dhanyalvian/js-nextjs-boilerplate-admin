//- src/app/(admin)/peoples/interface.ts

import { DropdownResp } from "@/types/response";

export interface ReqPeopleFilter {
  gender?: string[],
}

export interface RespPeopleFilter {
  gender: DropdownResp[],
}

export interface RespPeopleList {
  id: number,
  name: string,
  originalName?: string,
  gender: string,
  posterPath?: string,
  thumbnailPath?: string,
  knownForDept?: string,
}
