//- src/app/(admin)/movies/column.tsx

import {
  CellImagePopup,
  imageColumnSize,
} from "@/components/core/data-table/columns"
import { RespMovieList } from "./interface"
import { Column } from "@/components/core/data-table/interface"
import { DateFormatted } from "@/lib/date"
import { Badge } from "@/components/ui/badge"

export const Columns: Column<RespMovieList>[] = [
  {
    key: "thumbnailPath",
    header: "Thumbnail",
    size: imageColumnSize,
    render: (row) => {
      return (
        <CellImagePopup
          src={row.thumbnailPath || ""}
          alt={row.title}
          title={row.title}
          className="p-1"
        />
      )
    },
  },
  {
    key: "title",
    header: "Title",
    render: (row) => {
      return (
        <div className="flex flex-col gap-1">
          <div>{row.title}</div>

          {row.originalTitle && row.originalTitle !== row.title && (
            <div className="line-clamp-1 text-xs text-muted-foreground/80">
              {row.originalTitle}
            </div>
          )}

          <Badge variant="secondary">
            {DateFormatted(row.releaseDate)}
          </Badge>
        </div>
      )
    },
  },
  {
    key: "overview",
    header: "Overview",
    size: 700,
    render: (row) => (
      <div className="text-wrap">
        {row.overview}
      </div>
    ),
  },
]
