//- src/data/nav.ts

import { nav } from "../types/nav"
import {
  DashboardSquare02Icon,
  Settings01Icon,
  UserCircleIcon,
  UserCheck01Icon,
  BellRingIcon,
  FlimSlateIcon,
  Tv01Icon,
  UserMultiple03Icon,
  Layers01Icon,
  LayerIcon,
  WebhookIcon,
  HistoryIcon,
  InvestigationIcon,
  RefreshCcwDotIcon,
  RefreshCcwIcon,
  Link04Icon,
  ApiIcon,
} from "@hugeicons/core-free-icons"

export const dataNav: nav = {
  navMain: [
    {
      id: "dashboard",
      title: "Dashboard",
      url: "/",
      icon: DashboardSquare02Icon,
    },
    {
      id: "movies",
      title: "Movies",
      url: "/movies",
      icon: FlimSlateIcon,
      soon: true,
    },
    {
      id: "tvs",
      title: "TV Shows",
      url: "/tvs",
      icon: Tv01Icon,
      soon: true,
    },
    {
      id: "peoples",
      title: "Peoples",
      url: "/peoples",
      icon: UserMultiple03Icon,
      soon: true,
    },
    {
      id: "collections",
      title: "Collections",
      url: "/collections",
      icon: Layers01Icon,
      soon: true,
    },
    {
      id: "genres",
      title: "Genres",
      url: "/genres",
      icon: LayerIcon,
      soon: true,
    },
    {
      id: "syncs",
      title: "Synchronization",
      url: "#",
      icon: RefreshCcwIcon,
      submenus: [
        {
          id: "overviews",
          title: "Overview",
          url: "/syncs/overviews",
          icon: InvestigationIcon,
          soon: true,
        },
        {
          id: "manuals",
          title: "Manual",
          url: "/syncs/manuals",
          icon: RefreshCcwDotIcon,
          soon: true,
        },
        {
          id: "history",
          title: "History",
          url: "/syncs/histories",
          icon: HistoryIcon,
          soon: true,
        },
        {
          id: "setting",
          title: "Setting",
          url: "/overviews/settings",
          icon: Settings01Icon,
          soon: true,
        },
      ],
    },
    {
      id: "system-integrations",
      title: "System Integration",
      url: "#",
      icon: WebhookIcon,
      submenus: [
        {
          id: "connections",
          title: "Connection",
          url: "/connections",
          icon: Link04Icon,
          soon: true,
        },
        {
          id: "api-status",
          title: "API Status",
          url: "/api-status",
          icon: ApiIcon,
          soon: true,
        },
      ],
    },
    {
      id: "settings",
      title: "Settings",
      url: "/settings",
      icon: Settings01Icon,
      soon: true,
    },
  ],
  navSecondary: [],
  navUser: [
    {
      id: "profile",
      title: "Profile",
      url: "/accounts/profiles",
      icon: UserCircleIcon,
    },
    {
      id: "account",
      title: "Account",
      url: "/accounts/accounts",
      icon: UserCheck01Icon,
    },
    {
      id: "notification",
      title: "Notification",
      url: "/accounts/notifications",
      icon: BellRingIcon,
    },
  ],
}
