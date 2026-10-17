import { createFileRoute } from "@tanstack/react-router";
import { Bell, CalendarDays, FileText, LayoutDashboard, Settings, Stethoscope } from "lucide-react";
import { DashboardLayout, type NavItem } from "@/components/layout/DashboardLayout";

const items: NavItem[] = [
  { title: "Dashboard", url: "/patient", icon: LayoutDashboard, exact: true },
  { title: "Find doctors", url: "/patient/doctors", icon: Stethoscope },
  { title: "Appointments", url: "/patient/appointments", icon: CalendarDays },
  { title: "Prescriptions", url: "/patient/prescriptions", icon: FileText },
  { title: "Notifications", url: "/patient/notifications", icon: Bell },
  { title: "Settings", url: "/patient/settings", icon: Settings },
];

export const Route = createFileRoute("/patient")({
  component: () => <DashboardLayout role="Patient" items={items} user={{ name: "Michael Brown", initials: "MB" }} />,
});
