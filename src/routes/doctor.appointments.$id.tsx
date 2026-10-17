import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Avatar, Panel, StatusBadge } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { appointments } from "@/mocks/sample-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/doctor/appointments/$id")({
  loader: ({ params }) => {
    const appt = appointments.find((a) => a.id === params.id);
    if (!appt) throw notFound();
    return { appt };
  },
  head: () => seo("Appointment details", "Patient appointment details and prescription."),
  notFoundComponent: () => <p className="py-10 text-center text-muted-foreground">Appointment not found.</p>,
  component: Detail,
});

function Detail() {
  const { appt } = Route.useLoaderData();
  const [meds, setMeds] = useState([{ name: "", dosage: "", frequency: "", duration: "" }]);
  return (
    <>
      <Link to="/doctor/appointments" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />Back to appointments</Link>
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel className="lg:self-start">
          <div className="flex items-center gap-4"><Avatar initials={appt.patient.split(" ").map((w) => w[0]).join("")} size="lg" tone="secondary" />
            <div><h1 className="text-xl font-semibold">{appt.patient}</h1><p className="text-sm text-muted-foreground">{appt.patientAge} years · {appt.id}</p></div></div>
          <dl className="mt-5 space-y-2 text-sm">
            {[["Date", appt.date], ["Time", appt.time], ["Type", appt.type], ["Fee", `$${appt.fee}`]].map(([k, v]) => <div key={k} className="flex justify-between"><dt className="text-muted-foreground">{k}</dt><dd>{v}</dd></div>)}
            <div className="flex justify-between"><dt className="text-muted-foreground">Status</dt><dd><StatusBadge status={appt.status} /></dd></div>
          </dl>
          <div className="mt-5 rounded-xl bg-muted p-3 text-sm"><p className="font-medium">Reason</p><p className="text-muted-foreground">{appt.reason}</p></div>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <Button variant="outline" onClick={() => toast.info("Requires API connection.")}>Reschedule</Button>
            <Button onClick={() => toast.info("Requires API connection.")}>Mark complete</Button>
          </div>
        </Panel>
        <Panel title="Write prescription" className="lg:col-span-2">
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); toast.info("Saving prescriptions requires API connection."); }}>
            <div className="space-y-2"><Label>Diagnosis</Label><Input placeholder="e.g. Stage 1 hypertension" /></div>
            <div className="space-y-3">
              <Label>Medicines</Label>
              {meds.map((_, i) => (
                <div key={i} className="grid gap-2 rounded-xl border p-3 sm:grid-cols-[2fr_1fr_1fr_1fr_auto]">
                  <Input placeholder="Medicine" /><Input placeholder="Dosage" /><Input placeholder="Frequency" /><Input placeholder="Duration" />
                  <Button type="button" variant="ghost" size="icon" onClick={() => setMeds(meds.filter((_, j) => j !== i))} aria-label="Remove"><Trash2 className="h-4 w-4" /></Button>
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" onClick={() => setMeds([...meds, { name: "", dosage: "", frequency: "", duration: "" }])}><Plus className="h-4 w-4" />Add medicine</Button>
            </div>
            <div className="space-y-2"><Label>Notes</Label><Textarea rows={3} placeholder="Advice, follow-up…" /></div>
            <Button type="submit">Save prescription</Button>
          </form>
        </Panel>
      </div>
    </>
  );
}
