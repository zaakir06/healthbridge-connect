import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, CheckCircle2, FileText, Video } from "lucide-react";
import { Avatar, DoctorCard, PageHeader, Panel, StatCard, StatusBadge } from "@/components/common";
import { Button } from "@/components/ui/button";
import { appointments, doctors, notifications } from "@/mocks/sample-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/patient/")({
  head: () => seo("Patient dashboard", "Your upcoming appointments and health overview."),
  component: PatientDashboard,
});

function PatientDashboard() {
  const upcoming = appointments.filter((a) => a.status === "upcoming");
  const next = upcoming[0];
  return (
    <>
      <PageHeader title="Good morning, Michael" description="Here's what's coming up for your health." actions={<Button asChild><Link to="/patient/doctors">Book appointment</Link></Button>} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Upcoming" value={String(upcoming.length)} icon={CalendarDays} />
        <StatCard label="Completed visits" value="12" icon={CheckCircle2} tone="success" />
        <StatCard label="Prescriptions" value="4" icon={FileText} tone="secondary" />
        <StatCard label="Video consults" value="3" icon={Video} tone="warning" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {next && (
          <div className="rounded-2xl bg-gradient-brand p-6 text-primary-foreground shadow-lift lg:col-span-2">
            <p className="text-sm opacity-80">Next appointment</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-background/20 text-lg font-semibold">SM</span>
              <div className="flex-1">
                <h3 className="text-xl font-semibold">{next.doctor}</h3>
                <p className="opacity-90">{next.specialty} · {next.type}</p>
              </div>
              <div className="rounded-xl bg-background/15 px-4 py-2 text-right">
                <p className="font-semibold">{next.date}</p><p className="text-sm opacity-90">{next.time}</p>
              </div>
            </div>
          </div>
        )}
        <Panel title="Notifications" action={<Link to="/patient/notifications" className="text-sm text-primary">View all</Link>}>
          <ul className="space-y-3">
            {notifications.slice(0, 3).map((n) => (
              <li key={n.id} className="text-sm"><p className="font-medium">{n.title}</p><p className="text-muted-foreground">{n.time}</p></li>
            ))}
          </ul>
        </Panel>
      </div>
      <Panel title="Recent appointments" className="mt-6" action={<Link to="/patient/appointments" className="text-sm text-primary">View all</Link>}>
        <ul className="divide-y">
          {appointments.slice(0, 4).map((a) => (
            <li key={a.id} className="flex flex-wrap items-center gap-3 py-3">
              <Avatar initials={a.doctor.split(" ").slice(1).map((w) => w[0]).join("")} size="sm" />
              <div className="min-w-0 flex-1"><p className="font-medium">{a.doctor}</p><p className="text-sm text-muted-foreground">{a.specialty}</p></div>
              <p className="text-sm text-muted-foreground">{a.date} · {a.time}</p>
              <StatusBadge status={a.status} />
            </li>
          ))}
        </ul>
      </Panel>
      <h2 className="mb-4 mt-8 text-lg font-semibold">Recommended for you</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{doctors.slice(3, 6).map((d) => <DoctorCard key={d.id} doctor={d} />)}</div>
    </>
  );
}
