"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import {
  Building2,
  Command,
  LayoutDashboard,
  LockKeyhole,
  ShieldCheck,
  UserCog,
  Users,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "Jane Cooper",
    email: "jane@permission.app",
    avatar: "/avatars/jane.jpg",
  },
  teams: [
    {
      name: "Permission",
      logo: ShieldCheck,
      plan: "Enterprise",
    },
    {
      name: "Acme Workspace",
      logo: Building2,
      plan: "Business",
    },
    {
      name: "Internal Sandbox",
      logo: Command,
      plan: "Developer",
    },
  ],
  navMain: [
    {
      title: "Overview",
      url: "/dashboard",
      icon: LayoutDashboard,
      isActive: true,
    },
    {
      title: "Members",
      url: "/members",
      icon: Users,
    },
    {
      title: "Permissions",
      url: "/permissions",
      icon: LockKeyhole,
    },
    {
      title: "Role",
      url: "/roles",
      icon: UserCog,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()
  const navItems = data.navMain.map((item) => ({
    ...item,
    isActive: pathname === item.url,
  }))

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navItems} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
