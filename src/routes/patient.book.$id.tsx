import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Avatar, PageHeader, Panel } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { doctors } from "@/mocks/sample-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/patient/book/$id")({
  validateSearch: (s: Record<string, unknown>) => ({ slot: typeof s.slot === "string" ? s.slot : "10:00" }),
  loader: ({ params }) => {
    const doctor = doctors.find((d) => d.id === params.id);
    if (!doctor) throw notFound();
    return { doctor };
  },
  head: () => seo("Book appointment", "Confirm your appointment details."),
  component: Book,
});

function Book() {
  const { doctor } = Route.useLoaderData();
  const { slot } = Route.useSearch();
  const [type, setType] = useState("in-person");
  const [done, setDone] = useState(false);
  const platformFee = 5;
  return (
    <>
      <PageHeader title="Confirm booking" description="Review details before confirming." />
      <div className="grid gap-6 lg:grid-cols-3">
        <form className="space-y-6 lg:col-span-2" onSubmit={(e) => { e.preventDefault(); /* TODO: api.post(endpoints.appointments.create, …) */ setDone(true); toast.info("Preview only — booking not sent to the server."); }}>
          <Panel title="Consultation type">
            <RadioGroup value={type} onValueChange={setType} className="grid gap-3 sm:grid-cols-2">
              {[["in-person", "In-person visit", doctor.hospital], ["video", "Video consultation", "Secure online call"]].map(([v, t, d]) => (
                <Label key={v} htmlFor={v} className="flex cursor-pointer items-start gap-3 rounded-xl border p-4 has-[:checked]:border-primary has-[:checked]:bg-primary-soft">
                  <RadioGroupItem id={v} value={v} className="mt-0.5" />
                  <div><p className="font-medium">{t}</p><p className="text-sm font-normal text-muted-foreground">{d}</p></div>
                </Label>
              ))}
            </RadioGroup>
          </Panel>
          <Panel title="Reason for visit">
            <Textarea placeholder="Describe your symptoms or reason for the appointment…" rows={4} />
          </Panel>
          <Button type="submit" size="lg" className="w-full sm:w-auto">Confirm & pay ${doctor.fee + platformFee}</Button>
        </form>
        <Panel title="Summary" className="lg:self-start">
          <div className="flex items-center gap-3"><Avatar initials={doctor.initials} /><div><p className="font-medium">{doctor.name}</p><p className="text-sm text-muted-foreground">{doctor.specialty}</p></div></div>
          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Date</dt><dd>Mon, Oct 19</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Time</dt><dd>{slot}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Consultation</dt><dd>${doctor.fee}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Platform fee</dt><dd>${platformFee}</dd></div>
            <div className="flex justify-between border-t pt-2 font-semibold"><dt>Total</dt><dd>${doctor.fee + platformFee}</dd></div>
          </dl>
        </Panel>
      </div>
      <Dialog open={done} onOpenChange={setDone}>
        <DialogContent className="text-center">
          <CheckCircle2 className="mx-auto h-14 w-14 text-success" />
          <DialogHeader><DialogTitle className="text-center">Booking preview complete</DialogTitle>
            <DialogDescription className="text-center">Once your API is connected, this will confirm your appointment with {doctor.name} at {slot}.</DialogDescription>
          </DialogHeader>
          <Button asChild><Link to="/patient/appointments">View appointments</Link></Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
