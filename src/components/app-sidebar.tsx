import { BatteryCharging, Fan, Gpu, Hexagon, Home, ImagePlay, Info, Keyboard, LogOut, Settings } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { NavLink, useLocation } from "react-router-dom"
import { exit } from '@tauri-apps/plugin-process'
import { useState, useEffect } from "react"

// Menu items.
const items = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Aura sync",
    url: "/aura",
    icon: Keyboard,
  },
  {
    title: "AniMe matrix",
    url: "/anime",
    icon: ImagePlay,
  },
  {
    title: "Armoury settings",
    url: "/armoury",
    icon: Hexagon,
  },
  {
    title: "Fan curves",
    url: "/fan",
    icon: Fan,
  },
  {
    title: "Gpu modes",
    url: "/gpu-modes",
    icon: Gpu,
  },
  {
    title: "Power settings",
    url: "/power",
    icon: BatteryCharging,
  },
  {
    title: "App settings",
    url: "/settings",
    icon: Settings,
  },
  {
    title: "About",
    url: "/about",
    icon: Info,
  },
]

export function AppSidebar() {
  const location = useLocation()
  const [currentPath, setCurrentPath] = useState(location.pathname)
  
  useEffect(() => {
    setCurrentPath(location.pathname)
  }, [location.pathname])

  const handleExit = async () => {
    try {
      await exit(0)
    } catch (error) {
      console.error('Error to close app:', error)
    }
  }

  return (
    <Sidebar collapsible="icon" variant="floating">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Control Center</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const isActive = currentPath === item.url || 
                  (item.url !== "/" && currentPath.startsWith(item.url))
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild isActive={isActive}>
                      <NavLink to={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <SidebarMenuButton onClick={handleExit}>
                <LogOut />
                <span>Exit</span>
              </SidebarMenuButton>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}