//- src/app/(admin)/master-data/competitions/column.tsx

import {
  CellImagePopup,
  imageColumnSize,
} from "@/components/core/data-table/columns"
import { Badge } from "@/components/ui/badge"
import { RespCompetitionList } from "./interface"
import { Column } from "@/components/core/data-table/interface"

export const Columns: Column<RespCompetitionList>[] = [
  {
    key: "emblem",
    header: "Emblem",
    size: imageColumnSize,
    render: (row) => {
      return (
        <CellImagePopup
          src={row.emblem || ""}
          alt={row.name}
          title={row.name}
          className="p-1"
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
            {row.code}
          </Badge>
        </div>
      )
    },
  },
  {
    key: "type",
    header: "Type",
    size: 250,
  },
  {
    key: "plan",
    header: "Plan",
    size: 250,
  },
]
