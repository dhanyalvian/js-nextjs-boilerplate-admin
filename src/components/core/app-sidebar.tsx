//- components/core/app-sidebar.tsx

"use client"

import * as React from "react"
import { NavMenu } from "@/components/core/nav-main"
import { NavUser } from "@/components/core/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { NavSecondary } from "./nav-secondary"
import { dataNav } from "@/data/nav"
import Link from "next/link"
import { AppConfig } from "@/lib/app"
import { cn } from "@/lib/utils"
import { HugeiconsIcon } from "@hugeicons/react"
import { GalleryVerticalEndIcon } from "@hugeicons/core-free-icons"

export function AppSidebar({ className, ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      variant="floating"
      collapsible="icon"
      {...props}
      className={cn(
        "pr-0 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(2))+2px)] *:data-[slot=sidebar-inner]:bg-header",
        className
      )}
    >
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="data-[slot=sidebar-menu-button]:p-1.5!" asChild>
              <Link href="/" aria-label="Dashboard">
                <HugeiconsIcon
                  icon={GalleryVerticalEndIcon}
                  strokeWidth={2}
                  className="size-5.5! text-sidebar-icon"
                />
                <span className="text-base font-semibold mt-0.5">{AppConfig.appName}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMenu menus={dataNav.navMenu} />
        <NavSecondary menus={dataNav.navSecondary} className="mt-auto" />
      </SidebarContent>

      <SidebarFooter>
        <NavUser menus={dataNav.navUser} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}
