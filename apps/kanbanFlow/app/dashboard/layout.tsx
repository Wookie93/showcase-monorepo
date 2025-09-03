import { SidebarProvider, SidebarTrigger, SidebarInset } from "@repo/ui/components/ui/sidebar"
import { PopoverTrigger} from "@repo/ui/components/ui/popover"
import { AppSidebar } from "../../components/AppSidebar"
import { Button } from "@repo/ui/components/ui/button"
import SettingsIco from "../../components/SVGComponents/SettingsIco"
import MobileProjectSwitcher from "../../components/MobileProjektSwitcher"
 
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
        <SidebarInset>
            <div className="flex p-4">
                  <p className="hidden sm:block">Platform Launch</p>
                  <MobileProjectSwitcher className="sm:hidden">
                    <PopoverTrigger>Platform Launch +</PopoverTrigger>
                  </MobileProjectSwitcher>
                  <div className="flex items-center ml-auto">
                      <Button variant="default">+Add new task</Button>
                      <Button variant="ghost"><SettingsIco/></Button>
                  </div>
            </div>
            <div className="flex flex-1 p-4">
              {children}
            </div>
        </SidebarInset>
    </SidebarProvider>
  )
}