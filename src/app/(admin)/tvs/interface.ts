//- src/app/(admin)/tvs/interface.ts

import { DropdownResp } from "@/types/response";

export interface ReqTvFilter {
  genre?: string[],
}

export interface RespTvFilter {
  genre: DropdownResp[],
}

export interface RespTvList {
  id: number,
  title: string,
  originalTitle?: string,
  originalLanguage: string,
  overview: string,
  releaseDate: string,
  posterPath?: string,
  thumbnailPath?: string,
}
