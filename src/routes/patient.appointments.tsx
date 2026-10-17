import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageHeader } from "@/components/common";
import { AppointmentsTable } from "@/components/common/AppointmentsTable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { appointments } from "@/mocks/sample-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/patient/appointments")({
  head: () => seo("My appointments", "Upcoming and past appointments."),
  component: PatientAppointments,
});

const mine = appointments.filter((a) => a.patient === "Michael Brown" || a.status !== "pending");

function PatientAppointments() {
  return (
    <>
      <PageHeader title="Appointments" description="Manage upcoming visits and review your history." />
      <Tabs defaultValue="upcoming">
        <TabsList><TabsTrigger value="upcoming">Upcoming</TabsTrigger><TabsTrigger value="past">Past</TabsTrigger><TabsTrigger value="cancelled">Cancelled</TabsTrigger></TabsList>
        <TabsContent value="upcoming" className="mt-4">
          <AppointmentsTable rows={mine.filter((a) => a.status === "upcoming")} action={() => <Button size="sm" variant="ghost" className="text-destructive" onClick={() => toast.info("Cancel requires API connection.")}>Cancel</Button>} />
        </TabsContent>
        <TabsContent value="past" className="mt-4"><AppointmentsTable rows={mine.filter((a) => a.status === "completed")} /></TabsContent>
        <TabsContent value="cancelled" className="mt-4"><AppointmentsTable rows={mine.filter((a) => a.status === "cancelled")} /></TabsContent>
      </Tabs>
    </>
  );
}
