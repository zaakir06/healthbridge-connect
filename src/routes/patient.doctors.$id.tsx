import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Briefcase, Clock, Languages, MapPin, Star } from "lucide-react";
import { Avatar, Panel } from "@/components/common";
import { DayPicker, SlotPicker } from "@/components/common/SlotPicker";
import { Button } from "@/components/ui/button";
import { doctors } from "@/mocks/sample-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/patient/doctors/$id")({
  loader: ({ params }) => {
    const doctor = doctors.find((d) => d.id === params.id);
    if (!doctor) throw notFound();
    return { doctor };
  },
  head: ({ loaderData }) => seo(loaderData?.doctor.name ?? "Doctor", loaderData ? `${loaderData.doctor.specialty} · book an appointment` : "Doctor profile"),
  notFoundComponent: () => <p className="py-10 text-center text-muted-foreground">Doctor not found.</p>,
  component: DoctorProfile,
});

function DoctorProfile() {
  const { doctor } = Route.useLoaderData();
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<string>();
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <Panel>
          <div className="flex flex-col gap-5 sm:flex-row">
            <Avatar initials={doctor.initials} size="xl" />
            <div className="flex-1">
              <h1 className="text-2xl font-semibold">{doctor.name}</h1>
              <p className="text-primary">{doctor.specialty}</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-warning text-warning" />{doctor.rating} ({doctor.reviews} reviews)</span>
                <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" />{doctor.experience} years</span>
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{doctor.hospital}, {doctor.location}</span>
                <span className="flex items-center gap-1"><Languages className="h-4 w-4" />{doctor.languages.join(", ")}</span>
              </div>
            </div>
          </div>
          <p className="mt-5 text-muted-foreground">{doctor.about}</p>
        </Panel>
        <Panel title="Available slots">
          <DayPicker value={day} onChange={setDay} />
          <div className="mt-5"><SlotPicker value={slot} onChange={setSlot} /></div>
        </Panel>
      </div>
      <div className="lg:sticky lg:top-24 lg:self-start">
        <Panel>
          <p className="text-sm text-muted-foreground">Consultation fee</p>
          <p className="font-display text-4xl font-semibold">${doctor.fee}</p>
          <p className="mt-2 flex items-center gap-1 text-sm text-muted-foreground"><Clock className="h-4 w-4" /> 30 min session</p>
          <div className="mt-5 rounded-xl bg-muted p-3 text-sm">
            {slot ? <>Selected: <strong>{slot}</strong></> : "Select a time slot to continue"}
          </div>
          <Button className="mt-4 w-full" size="lg" disabled={!slot} asChild={!!slot}>
            {slot ? <Link to="/patient/book/$id" params={{ id: doctor.id }} search={{ slot }}>Book appointment</Link> : <span>Book appointment</span>}
          </Button>
        </Panel>
      </div>
    </div>
  );
}
