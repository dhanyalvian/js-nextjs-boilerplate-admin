//- src/app/(admin)/peoples/column.tsx

import {
  CellImagePopup,
  imageColumnSize,
} from "@/components/core/data-table/columns"
import { RespPeopleList } from "./interface"
import { Column } from "@/components/core/data-table/interface"

export const Columns: Column<RespPeopleList>[] = [
  {
    key: "thumbnailPath",
    header: "Thumbnail",
    size: imageColumnSize,
    render: (row) => {
      return (
        <CellImagePopup
          src={row.thumbnailPath || ""}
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
  },
  {
    key: "originalName",
    header: "Original Name",
    size: 400,
  },
  {
    key: "knownForDept",
    header: "Known For Department",
    size: 200,
  },
]
