import { createFileRoute } from "@tanstack/react-router";
import { CalendarClock, CalendarDays, FileText, LayoutDashboard, UserCog } from "lucide-react";
import { DashboardLayout, type NavItem } from "@/components/layout/DashboardLayout";

const items: NavItem[] = [
  { title: "Dashboard", url: "/doctor", icon: LayoutDashboard, exact: true },
  { title: "Appointments", url: "/doctor/appointments", icon: CalendarDays },
  { title: "Availability", url: "/doctor/availability", icon: CalendarClock },
  { title: "Prescriptions", url: "/doctor/prescriptions", icon: FileText },
  { title: "Profile", url: "/doctor/profile", icon: UserCog },
];

export const Route = createFileRoute("/doctor")({
  component: () => <DashboardLayout role="Doctor" items={items} user={{ name: "Dr. Sarah Mitchell", initials: "SM" }} />,
});
