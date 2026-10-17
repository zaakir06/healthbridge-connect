import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Avatar, PageHeader, Panel, StatusBadge } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { doctors } from "@/mocks/sample-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/doctor/profile")({
  head: () => seo("Doctor profile", "Manage your public profile."),
  component: Profile,
});

function Profile() {
  const d = doctors[0];
  return (
    <>
      <PageHeader title="Profile management" description="This is what patients see on your public profile." />
      <form className="grid gap-6 lg:grid-cols-3" onSubmit={(e) => { e.preventDefault(); toast.info("Saving requires API connection."); }}>
        <Panel className="text-center lg:self-start">
          <div className="flex flex-col items-center"><Avatar initials={d.initials} size="xl" />
            <h2 className="mt-3 text-lg font-semibold">{d.name}</h2><p className="text-sm text-primary">{d.specialty}</p>
            <div className="mt-2"><StatusBadge status="Approved" /></div>
            <Button variant="outline" type="button" className="mt-4">Change photo</Button></div>
        </Panel>
        <Panel title="Professional details" className="lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            {[["Full name", d.name], ["Specialty", d.specialty], ["Experience (years)", String(d.experience)], ["Consultation fee ($)", String(d.fee)], ["Hospital / clinic", d.hospital], ["Location", d.location], ["Languages", d.languages.join(", ")], ["License number", "MD-554210"]].map(([l, v]) => (
              <div key={l} className="space-y-2"><Label>{l}</Label><Input defaultValue={v} /></div>
            ))}
          </div>
          <div className="mt-4 space-y-2"><Label>About</Label><Textarea rows={4} defaultValue={d.about} /></div>
          <Button type="submit" className="mt-6">Save profile</Button>
        </Panel>
      </form>
    </>
  );
}
