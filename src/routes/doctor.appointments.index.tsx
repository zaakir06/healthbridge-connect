import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/common";
import { AppointmentsTable } from "@/components/common/AppointmentsTable";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { appointments } from "@/mocks/sample-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/doctor/appointments/")({
  head: () => seo("Appointments", "Upcoming and past patient appointments."),
  component: DoctorAppointments,
});

const view = (a: { id: string }) => <Button size="sm" variant="outline" asChild><Link to="/doctor/appointments/$id" params={{ id: a.id }}>Details</Link></Button>;

function DoctorAppointments() {
  return (
    <>
      <PageHeader title="Appointments" description="Review requests and upcoming visits." />
      <Tabs defaultValue="upcoming">
        <TabsList><TabsTrigger value="upcoming">Upcoming</TabsTrigger><TabsTrigger value="pending">Requests</TabsTrigger><TabsTrigger value="completed">Completed</TabsTrigger></TabsList>
        {(["upcoming", "pending", "completed"] as const).map((s) => (
          <TabsContent key={s} value={s} className="mt-4"><AppointmentsTable rows={appointments.filter((a) => a.status === s)} show="patient" action={view} /></TabsContent>
        ))}
      </Tabs>
    </>
  );
}
