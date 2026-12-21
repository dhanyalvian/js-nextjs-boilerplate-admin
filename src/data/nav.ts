//- src/data/nav.ts

import { nav } from "../types/nav"
import {
  DashboardSquare02Icon,
  Settings01Icon,
  UserCircleIcon,
  UserCheck01Icon,
  BellRingIcon,
  CookBookIcon,
  Package03Icon,
  UserGroup03Icon,
  Chat01Icon,
  ChatFeedbackIcon,
  QuotesIcon,
  ShoppingCart02Icon,
  Invoice03Icon,
  ContainerTruck01Icon,
  ExchangeDollarIcon,
  HelpCircleIcon,
} from "@hugeicons/core-free-icons"

export const dataNav: nav = {
  navMain: [],
  navMenu: [
    {
      id: "home",
      title: "",
      url: "#",
      submenus: [
        {
          id: "dashboard",
          title: "Dashboard",
          url: "/",
          icon: DashboardSquare02Icon,
        },
      ],
    },
    {
      id: "sales",
      title: "Sales",
      url: "#",
      submenus: [
        {
          title: "Order",
          url: "/sales/orders",
          icon: ShoppingCart02Icon,
        },
        {
          title: "Invoice",
          url: "/sales/invoices",
          icon: Invoice03Icon,
          soon: true,
        },
        {
          title: "Shipment",
          url: "/sales/shipments",
          icon: ContainerTruck01Icon,
          soon: true,
        },
        {
          title: "Credit Memo",
          url: "/sales/credit-memos",
          icon: ExchangeDollarIcon,
          soon: true,
        },
      ],
    },
    {
      id: "manages",
      title: "Manages",
      url: "#",
      submenus: [
        {
          title: "Product",
          url: "/manages/products",
          icon: Package03Icon,
        },
        {
          id: "recipes",
          title: "Recipe",
          url: "/manages/recipes",
          icon: CookBookIcon,
        },
        {
          title: "User",
          url: "/manages/users",
          icon: UserGroup03Icon,
        },
      ],
    },
    {
      id: "socials",
      title: "Socials",
      url: "#",
      submenus: [
        {
          title: "Post",
          url: "/socials/posts",
          icon: Chat01Icon,
        },
        {
          title: "Comment",
          url: "/socials/comments",
          icon: ChatFeedbackIcon,
        },
        {
          title: "Quote",
          url: "/socials/quotes",
          icon: QuotesIcon,
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "Helps",
      url: "/helps",
      icon: HelpCircleIcon,
      soon: true,
    },
    {
      title: "Settings",
      url: "/settings",
      icon: Settings01Icon,
      soon: true,
    },
  ],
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
