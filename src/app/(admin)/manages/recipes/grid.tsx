//- src/app/(admin)/manages/recipes/grid.tsx

import Image from "next/image"
import { RespManageRecipeList } from "./interface"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import { HugeiconsIcon } from "@hugeicons/react"
import { ChefHatIcon, ListXIcon } from "@hugeicons/core-free-icons"
import { PhotoGridLayout } from "@/components/core/data-table/grid"
import { CellIcon } from "@/components/core/data-table/columns"

const skeletonCount = 8

interface ManageRecipeGridProps {
  data: RespManageRecipeList[],
  isLoading?: boolean,
  emptyMessage?: string,
}
export const ManageRecipeGrid = ({
  data,
  isLoading = false,
  emptyMessage = "Belum ada data.",
}: ManageRecipeGridProps) => {
  if (isLoading) {
    return (
      <PhotoGridLayout>
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <div key={i} className="mx-auto flex w-full flex-col gap-2">
            <Skeleton className="aspect-square w-full rounded-2xl" />
            <Skeleton className="h-4 w-3/4 rounded" />
            <Skeleton className="h-4 w-1/2 rounded" />
          </div>
        ))}
      </PhotoGridLayout>
    )
  }

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
        <div className="mb-3 rounded-lg bg-muted p-2">
          <HugeiconsIcon
            icon={ListXIcon}
            strokeWidth={1.5}
            className="size-6 text-muted-foreground"
          />
        </div>
        <p className="text-xs text-muted-foreground/80">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <PhotoGridLayout>
      {data.map((row) => (
        <div key={row.id} className="group mx-auto flex w-full flex-col gap-2">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-sidebar-border bg-muted">
            <Image
              src={row.image || "/images/thumbnail-default.png"}
              alt={row.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
              className={cn(
                "object-cover transition-transform duration-300 group-hover:scale-105",
                !row.image && "opacity-70",
              )}
              unoptimized
            />
            <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
          </div>

          <div className="flex flex-col gap-1 mb-3">
            <div className="wrap-break-word text-xs-plus font-medium leading-tight">
              {row.name}
            </div>
            <Badge variant="secondary" className="w-fit">
              <CellIcon
                icon={ChefHatIcon}
                text={row.cuisine}
                className="text-muted-foreground"
              />
            </Badge>
          </div>
        </div>
      ))}
    </PhotoGridLayout>
  )
}
