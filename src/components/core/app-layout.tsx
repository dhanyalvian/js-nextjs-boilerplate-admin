//- components/core/app-footer.tsx

import React from "react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb"
import { Separator } from "../ui/separator"
import Link from "next/link"
import { AppConfig } from "@/lib/app"
import { cn } from "@/lib/utils"
import { Home04Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

interface AppHeaderProps {
  breadcrumbItems?: { label: string; href?: string }[]
}

const AppHeader = ({ breadcrumbItems }: AppHeaderProps) => {
  return (
    <header
      className={cn(
        "flex h-11 shrink-0 items-center gap-2",
        "transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-11",
      )}
    >
      <div className="flex items-center gap-2 px-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">
                <HugeiconsIcon
                  icon={Home04Icon}
                  strokeWidth={2}
                  className="size-4.5! text-sidebar-icon hover:text-label"
                />
              </BreadcrumbLink>
            </BreadcrumbItem>

            <Separator
              orientation="vertical"
              className="mr-1.5 data-[orientation=vertical]:h-4 bg-sidebar-border"
            />

            {breadcrumbItems?.map((item, index) => {
              const isLast = index === breadcrumbItems.length - 1

              return (
                <React.Fragment key={index}>
                  <BreadcrumbItem className="hidden md:block">
                    {item.href ? (
                      <BreadcrumbLink href={item.href} className="text-label text-md font-medium">
                        {item.label}
                      </BreadcrumbLink>
                    ) : (
                      <BreadcrumbPage className="text-label text-md font-medium">
                        {item.label}
                      </BreadcrumbPage>
                    )}
                  </BreadcrumbItem>

                  {!isLast && <BreadcrumbSeparator />}
                </React.Fragment>
              )
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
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
