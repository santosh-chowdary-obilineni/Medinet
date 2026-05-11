import { createFileRoute, Outlet } from "@tanstack/react-router";
import { DashboardShell } from "@/components/dashboard-shell";

export const Route = createFileRoute("/app")({
  component: () => (
    <DashboardShell>
      <Outlet />
    </DashboardShell>
  ),
});
