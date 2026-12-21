//- src/components/core/nav-main.tsx

"use client"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { ChevronRightIcon } from "@hugeicons/core-free-icons"
import { navObj } from "@/types/nav"

interface NavMainProps {
  menus: navObj[],
}
export const NavMain = ({ menus }: NavMainProps) => {
  const pathname = usePathname()

  return (
    <SidebarGroup>
      <SidebarMenu className="gap-0.5">
        {menus.map((menu) => {
          return (
            (menu.submenus && menu.submenus.length > 0) ? (
              <Collapsible
                key={menu.title}
                asChild
                className="group/collapsible"
                defaultOpen={menu.show == false ? false : (menu.submenus?.some((submenu) => submenu.url === pathname) || !menu.soon)}
              >
                <SidebarMenuItem className="gap-0.5">
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton
                      tooltip={menu.title}
                      isActive={menu.submenus?.some((submenu) => submenu.url === pathname)}
                      className={`rounded-full ${menu.soon ? "text-muted-foreground/70" : ""}`}
                    >
                      {menu.icon && <HugeiconsIcon icon={menu.icon} className="nav-icon text-sidebar-icon" />}
                      <span className="font-sidebar-menu">{menu.title}</span>
                      <HugeiconsIcon
                        icon={ChevronRightIcon}
                        strokeWidth={2}
                        className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"
                      />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>

                  <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
                    <SidebarMenuSub className="gap-0.5 pt-0.5 pb-0">
                      {menu.submenus?.map((submenu) => (
                        <SidebarMenuSubItem key={submenu.title}>
                          <SidebarMenuSubButton
                            asChild
                            isActive={pathname === submenu.url}
                            className={`rounded-full overflow-visible ${submenu.soon ? "text-muted-foreground/70" : ""}`}
                          >
                            <Link href={submenu.url}>
                              {submenu.icon &&
                                <HugeiconsIcon
                                  icon={submenu.icon}
                                  strokeWidth={1.5}
                                  className={`nav-icon ${submenu.soon ? "text-muted-foreground/70" : "text-sidebar-icon"}`}
                                />
                              }
                              <span className={`font-sidebar-menu ${submenu.soon ? "text-muted-foreground/70" : ""}`}>
                                {submenu.title}
                              </span>
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            ) : (
              <SidebarMenuItem key={menu.title} data-active={true}>
                <SidebarMenuButton
                  asChild
                  tooltip={menu.title}
                  isActive={pathname === menu.url}
                  className={`rounded-full ${menu.soon ? "text-muted-foreground/70" : ""}`}
                >
                  <Link href={menu.url}>
                    {menu.icon && <HugeiconsIcon icon={menu.icon} className="nav-icon text-sidebar-icon" />}
                    <span className="font-sidebar-menu">{menu.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          )
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}

export const NavMenu = ({ menus }: NavMainProps) => {
  const pathname = usePathname()

  return (
    <SidebarGroup>
      {menus.map((menu) => (
        <div key={menu.id ?? menu.title} className="mb-2">
          <Collapsible defaultOpen className="group/nav-group">
            {menu.title && (
              <CollapsibleTrigger asChild>
                <SidebarGroupLabel
                  asChild
                  className="h-6 w-full cursor-pointer uppercase text-[11px] text-[#86868B] font-semibold hover:text-[#86868B]/80"
                >
                  <button type="button">
                    <span className="flex-1 text-left">{menu.title}</span>
                    <HugeiconsIcon
                      icon={ChevronRightIcon}
                      strokeWidth={2}
                      className="ml-auto size-3.5! transition-transform duration-200 group-data-[state=open]/nav-group:rotate-90"
                    />
                  </button>
                </SidebarGroupLabel>
              </CollapsibleTrigger>
            )}
            <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
              <SidebarMenu className="gap-0.5">
                {menu.submenus?.map((submenu) => (
                  <SidebarMenuItem key={submenu.title} data-active={true} className="m-0">
                    <SidebarMenuButton
                      asChild
                      tooltip={submenu.title}
                      isActive={pathname === submenu.url}
                      className={`rounded-full overflow-visible`}
                    >
                      <Link
                        href={submenu.soon ? "#" : submenu.url}
                        aria-disabled={submenu.soon}
                        tabIndex={submenu.soon ? -1 : undefined}
                        onClick={submenu.soon ? (e) => e.preventDefault() : undefined}
                        className={submenu.soon ? "cursor-not-allowed" : ""}
                      >
                        {submenu.icon && (
                          <HugeiconsIcon
                            icon={submenu.icon}
                            strokeWidth={1.5}
                            className={`nav-icon ${submenu.soon ? "text-muted-foreground/70" : "text-sidebar-icon"}`}
                          />
                        )}
                        <span className={`font-sidebar-menu ${submenu.soon ? "text-muted-foreground/70" : ""}`}>
                          {submenu.title}
                        </span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </CollapsibleContent>
          </Collapsible>
        </div>
      ))}
    </SidebarGroup>
  )
}
