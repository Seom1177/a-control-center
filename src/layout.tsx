import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full h-screen flex flex-col">
        {/* <SidebarTrigger /> */}
        <div className="p-3">
          {children}
        </div>
      </main>
    </SidebarProvider>
  )
}