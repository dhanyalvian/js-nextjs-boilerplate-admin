//- src/app/(admin)/master-data/teams/column.tsx

import {
  CellImagePopup,
  CellList,
  imageColumnSize,
} from "@/components/core/data-table/columns"
import { Badge } from "@/components/ui/badge"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { RespTeamList } from "./interface"
import { Column } from "@/components/core/data-table/interface"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@hugeicons/react"

export const Columns: Column<RespTeamList>[] = [
  {
    key: "crest",
    header: "Crest",
    size: imageColumnSize,
    render: (row) => {
      return (
        <CellImagePopup
          src={row.crest || ""}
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
          <Badge variant="secondary" className="">
            {row.shortName}
          </Badge>
          <Badge variant="secondary" className="text-muted-foreground">
            {row.tla}
          </Badge>
        </div>
      )
    },
  },
  {
    key: "venue",
    header: "Venue",
    size: 220,
    render: (row) => <div>{row.venue || "-"}</div>,
  },
  {
    key: "address",
    header: "Address",
    size: 370,
    render: (row) => {
      return (
        <div className="flex flex-col gap-1">
          <div>{row.address || "-"}</div>

          {row.website && (
            <Link href={row.website || ""} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="xs" className="rounded-full text-blue-500 hover:text-blue-700 hover:bg-transparent hover:border-blue-200">
                &nbsp;
                {row.website}
                <HugeiconsIcon icon={ArrowRight02Icon} />
              </Button>
            </Link>
          )}
        </div>
      )
    },
  },
  {
    key: "founded",
    header: "Founded",
    size: 100,
  },
  {
    key: "club_colors",
    header: "Club Colors",
    size: 140,
    render: (row) => {
      const clubColors = row.clubColors
        .split("/")
        .map((s) => s.trim())
        .filter(Boolean)

      return (
        <CellList records={clubColors} max={4} />
      )
    },
  },
]
