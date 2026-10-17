import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, DollarSign, Star, Users } from "lucide-react";
import { Avatar, PageHeader, Panel, StatCard, StatusBadge } from "@/components/common";
import { BarList } from "@/components/common/BarList";
import { Button } from "@/components/ui/button";
import { appointments, weeklyBookings } from "@/mocks/sample-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/doctor/")({
  head: () => seo("Doctor dashboard", "Your schedule and practice overview."),
  component: DoctorDashboard,
});

function DoctorDashboard() {
  const today = appointments.filter((a) => a.doctorId === "d1");
  return (
    <>
      <PageHeader title="Welcome, Dr. Mitchell" description="You have 3 appointments today." actions={<Button asChild variant="outline"><Link to="/doctor/availability">Manage slots</Link></Button>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Today's appointments" value="3" icon={CalendarDays} />
        <StatCard label="Total patients" value="1,284" icon={Users} tone="secondary" />
        <StatCard label="Earnings (Oct)" value="$8,420" hint="+12% vs last month" icon={DollarSign} tone="success" />
        <StatCard label="Rating" value="4.9" icon={Star} tone="warning" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Panel title="Today's schedule" className="lg:col-span-2" action={<Link to="/doctor/appointments" className="text-sm text-primary">View all</Link>}>
          <ul className="space-y-3">
            {today.map((a) => (
              <li key={a.id}>
                <Link to="/doctor/appointments/$id" params={{ id: a.id }} className="flex flex-wrap items-center gap-4 rounded-xl border p-3 transition hover:border-primary/40 hover:bg-muted/50">
                  <div className="w-14 text-center"><p className="font-display text-lg font-semibold">{a.time}</p></div>
                  <Avatar initials={a.patient.split(" ").map((w) => w[0]).join("")} size="sm" tone="secondary" />
                  <div className="min-w-0 flex-1"><p className="font-medium">{a.patient}</p><p className="truncate text-sm text-muted-foreground">{a.reason}</p></div>
                  <StatusBadge status={a.status} />
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Bookings this week"><BarList data={weeklyBookings.map((w) => ({ label: w.day, value: Math.round(w.value / 6) }))} /></Panel>
      </div>
    </>
  );
}
