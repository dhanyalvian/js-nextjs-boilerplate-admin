//- src/app/(admin)/genres/column.tsx

import { CellIcon } from "@/components/core/data-table/columns"
import { RespGenreList } from "./interface"
import { Column } from "@/components/core/data-table/interface"
import { Badge } from "@/components/ui/badge"
import { FlimSlateIcon, Tv01Icon } from "@hugeicons/core-free-icons"

export const Columns: Column<RespGenreList>[] = [
  {
    key: "name",
    header: "Name",
  },
  {
    key: "type",
    header: "Platform",
    size: 200,
    render: (row) => {
      return (
        <div className="flex gap-1">
          {row.isMovie && (
            <Badge variant="secondary">
              <CellIcon icon={FlimSlateIcon} text="Movie" />
            </Badge>
          )}
          {row.isTv && (
            <Badge variant="secondary">
              <CellIcon icon={Tv01Icon} text="TV" />
            </Badge>
          )}
        </div>
      )
    },
  },
]
