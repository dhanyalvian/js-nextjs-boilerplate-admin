//- src/app/(admin)/master-data/areas/column.tsx

import {
  CellImagePopup,
  imageColumnSize,
} from "@/components/core/data-table/columns"
import { Badge } from "@/components/ui/badge"
import { RespListArea } from "./interface"
import { Column } from "@/components/core/data-table/interface"

export const Columns: Column<RespListArea>[] = [
  {
    key: "flag",
    header: "Flag",
    size: imageColumnSize,
    render: (row) => {
      return (
        <CellImagePopup
          src={row.flag || ""}
          alt={row.name}
          title={row.name}
          // className="p-0.5"
        />
      )
    },
  },
  {
    key: "name",
    header: "Name",
    render: (row) => {
      return (
        <div className="flex flex-col gap-1">
          <div>{row.name}</div>
          <Badge variant="secondary" className="text-muted-foreground">
            {row.countryCode}
          </Badge>
        </div>
      )
    },
  },
]
