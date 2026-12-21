//- src/app/(admin)/movies/interface.ts

import { DropdownResp } from "@/types/response";

export interface ReqMovieFilter {
  genre?: string[],
}

export interface RespMovieFilter {
  genre: DropdownResp[],
}

export interface RespMovieList {
  id: number,
  title: string,
  originalTitle?: string,
  originalLanguage: string,
  overview: string,
  releaseDate: string,
  posterPath?: string,
  thumbnailPath?: string,
}
