import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { 
  UserPlus, 
  GraduationCap, 
  Users, 
  BookOpen, 
  BarChart3,
  Settings,
  Home,
  ListTodo
} from "lucide-react";
import { Link } from "react-router-dom";

const items = [
  // Removed Dashboard per request
  // Removed student/trainer pages per request
  {
    title: "Tasks",
    url: "/tasks",
    icon: ListTodo,
    description: "Manage tasks"
  },
];

export function AppSidebar() {
  return (
    <Sidebar className="border-r border-border bg-sidebar">
      <SidebarContent className="p-4">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-sm">
              <span className="text-primary-foreground font-bold text-lg">S</span>
            </div>
            <div>
              <h2 className="font-bold text-lg">Task Manager</h2>
              <p className="text-muted-foreground text-xs">Management System</p>
            </div>
          </div>
        </div>
        
        <SidebarGroup>
          <SidebarGroupLabel className="font-semibold text-sm uppercase tracking-wider mb-3">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="group">
                    <Link 
                      to={item.url}
                      className="flex items-center gap-3 p-3 rounded-xl transition-colors duration-150 hover:bg-sidebar-accent"
                    >
                      <div className="p-2 rounded-lg bg-secondary">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <span className="font-medium">{item.title}</span>
                        <p className="text-muted-foreground text-xs">{item.description}</p>
                      </div>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
