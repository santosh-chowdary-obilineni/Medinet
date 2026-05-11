import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Activity, LayoutDashboard, Hospital, Factory, ShieldCheck,
  Bot, ArrowLeftRight, BarChart3, Map, Siren, Pill, Stethoscope,
  LogOut, Settings, User, ChevronUp, Menu
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
  SidebarFooter
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const dashboards = [
  { title: "User", url: "/app/user", icon: Stethoscope },
  { title: "Hospital", url: "/app/hospital", icon: Hospital },
  { title: "Pharma", url: "/app/pharma", icon: Factory },
  { title: "Admin", url: "/app/admin", icon: ShieldCheck },
];
const ops = [
  { title: "AI Chatbot", url: "/app/chatbot", icon: Bot },
  { title: "Transfers", url: "/app/transfers", icon: ArrowLeftRight },
  { title: "Analytics", url: "/app/analytics", icon: BarChart3 },
  { title: "Heatmap", url: "/app/heatmap", icon: Map },
  { title: "Emergency", url: "/app/emergency", icon: Siren },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (p: string) => path === p;
  const nav = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    nav({ to: "/login" });
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <Link to="/app/admin" className="flex items-center gap-2 px-2 py-3">
          <div className="relative">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[var(--shadow-glow)]">
              <Activity className="h-5 w-5" strokeWidth={2.5} />
            </div>
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-tight">
              <span className="font-display text-sm font-bold tracking-tight">MedNet AI<span className="text-primary">+</span></span>
              <span className="text-[10px] uppercase tracking-wider text-sidebar-foreground/60">National Health Intel</span>
            </div>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] uppercase tracking-wider">Dashboards</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {dashboards.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <Link to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] uppercase tracking-wider">Operations</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {ops.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <Link to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {!collapsed && (
          <div className="mx-3 mt-4 rounded-lg border border-sidebar-border bg-sidebar-accent/40 p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-sidebar-foreground">
              <Pill className="h-3.5 w-3.5 text-primary" /> System Status
            </div>
            <div className="mt-2 space-y-1.5 text-[11px] text-sidebar-foreground/70">
              <div className="flex justify-between"><span>AI Service</span><span className="text-success">● Online</span></div>
              <div className="flex justify-between"><span>OCR Pipeline</span><span className="text-success">● Online</span></div>
              <div className="flex justify-between"><span>Forecasting</span><span className="text-warning">● Degraded</span></div>
            </div>
          </div>
        )}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="h-10 px-2 hover:bg-sidebar-accent data-[state=open]:bg-sidebar-accent">
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-bold">
                    DR
                  </div>
                  {!collapsed && (
                    <>
                      <div className="flex flex-col flex-1 ml-2 leading-tight">
                        <span className="text-sm font-semibold">Demo User</span>
                        <span className="text-xs text-sidebar-foreground/70">Hospital Admin</span>
                      </div>
                      <ChevronUp className="h-4 w-4 text-sidebar-foreground/70" />
                    </>
                  )}
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side={collapsed ? "right" : "top"} className="w-56">
                <DropdownMenuLabel className="font-semibold">Demo User</DropdownMenuLabel>
                <DropdownMenuLabel className="font-normal text-xs text-muted-foreground py-0 pb-2">Hospital Administrator</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer">
                  <User className="h-4 w-4 mr-2" />
                  <span>Profile Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Settings className="h-4 w-4 mr-2" />
                  <span>Preferences</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10">
                  <LogOut className="h-4 w-4 mr-2" />
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

export function CommandHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <h1 className="font-display text-xl font-semibold tracking-tight">{title}</h1>
      {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
