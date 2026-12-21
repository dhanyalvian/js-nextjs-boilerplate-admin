//- components/core/app-footer.tsx

import React from "react"
import Link from "next/link"
import { AppConfig } from "@/lib/app"
import { cn } from "@/lib/utils"

interface AppHeaderProps {
  // breadcrumbItems?: { label: string; href?: string }[]
  title?: string
  description?: string
}

const AppHeader = ({ title, description }: AppHeaderProps) => {
  return (
    <header
      className={cn(
        "flex shrink-0 flex-col gap-1 px-4 pb-3",
        "transition-[width,height] ease-linear",
      )}
    >
      {(title || description) && (
        <div className="flex flex-col gap-0 px-0 mt-3">
          {title && (
            <h1 className="text-2xl font-semibold tracking-tight text-label">
              {title}
            </h1>
          )}
          {description && (
            <p className="max-w-2xl text-xs-plus text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      )}
    </header>
  )
}

const AppMain = ({ children }: { children?: React.ReactNode }) => {
  return (
    <main className="flex-1 justify-between w-full p-2 pt-0 pr-2">
      <div className="flex flex-col justify-between gap-4">
        {children}
      </div>
    </main>
  )
}

const AppFooter = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="pb-2 text-center text-xs text-gray-600">
      © {currentYear} <Link href={AppConfig.appGithub} className="font-semibold hover:underline" target="blank">{AppConfig.appName}</Link>. All rights reserved.
    </footer>
  )
}

export { AppHeader, AppMain, AppFooter }
