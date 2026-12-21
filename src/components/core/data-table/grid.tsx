//- src/components/core/data-table/grid.tsx

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface PhotoGridLayoutProps {
  children: ReactNode,
  className?: string,
}
export const PhotoGridLayout = ({ children, className }: PhotoGridLayoutProps) => {
  return (
    <div className={cn(
      "grid grid-cols-2 gap-3 p-3",
      "md:grid-cols-4 lg:grid-cols-8 2xl:grid-cols-10",
      className,
    )}>
      {children}
    </div>
  )
}
