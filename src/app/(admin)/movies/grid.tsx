//- src/app/(admin)/movies/grid.tsx

import Image from "next/image"
import { RespMovieList } from "./interface"
import { DateFormatted } from "@/lib/date"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"
import { HugeiconsIcon } from "@hugeicons/react"
import { ListXIcon } from "@hugeicons/core-free-icons"

const skeletonCount = 12

interface MovieGridProps {
  data: RespMovieList[],
  isLoading?: boolean,
  emptyMessage?: string,
}
export const MovieGrid = ({
  data,
  isLoading = false,
  emptyMessage = "Belum ada data.",
}: MovieGridProps) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-10">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <div key={i} className="mx-auto flex w-full flex-col gap-2">
            <Skeleton className="aspect-2/3 w-full rounded-2xl" />
            <Skeleton className="h-4 w-3/4 rounded" />
            <Skeleton className="h-4 w-1/2 rounded" />
          </div>
        ))}
      </div>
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
    <div className="grid grid-cols-2 gap-3 p-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-10">
      {data.map((row) => (
        <div key={row.id} className="group mx-auto flex w-full flex-col gap-2">
          <div className="relative aspect-2/3 w-full overflow-hidden rounded-2xl border border-sidebar-border bg-muted">
            <Image
              src={row.posterPath || row.thumbnailPath || "/images/thumbnail-default.png"}
              alt={row.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
              className={cn(
                "object-cover transition-transform duration-300 group-hover:scale-105",
                !row.posterPath && !row.thumbnailPath && "opacity-70",
              )}
              unoptimized
            />
            <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/10" />
          </div>

          <div className="flex flex-col gap-1 mb-3">
            <p className="wrap-break-word text-xs-plus font-medium leading-tight">
              {row.title}
            </p>
            {row.originalTitle && row.originalTitle !== row.title && (
              <p className="line-clamp-1 text-xs text-muted-foreground/80">
                {row.originalTitle}
              </p>
            )}
            <Badge variant="secondary" className="w-fit">
              {DateFormatted(row.releaseDate)}
            </Badge>
          </div>
        </div>
      ))}
    </div>
  )
}
