import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { ModeToggle } from "../mode-toggle";
import ProfileMenu from "../profile-menu";

const Layout = ({ children }) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-screen min-h-screen bg-background">
        <div className="p-4 flex justify-between items-center w-full border-b border-border bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
          <div className="flex items-center gap-4">
            <SidebarTrigger className="p-2 rounded-lg hover:bg-accent transition-all duration-200" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">S</span>
              </div>
              <h1 className="text-xl font-bold">Task Manager</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ModeToggle />
            <ProfileMenu />
          </div>
        </div>
        <div className="p-6">
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
};

export default Layout;
