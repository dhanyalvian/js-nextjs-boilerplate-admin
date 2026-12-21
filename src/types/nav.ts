//- src/types/nav.ts

import { type IconSvgElement } from "@hugeicons/react"

export interface nav {
  navMain: navObj[],
  navMenu: navObj[],
  navSecondary: navObj[],
  navUser: navObj[],
}

export interface navObj {
  id?: string,
  title: string,
  url: string,
  desc?: string,
  icon?: IconSvgElement,
  submenus?: navObj[],
  soon?: boolean,
  show?: boolean,
}
