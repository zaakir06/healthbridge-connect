import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Avatar, PageHeader, Panel } from "@/components/common";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/patient/settings")({
  head: () => seo("Profile settings", "Manage your profile and preferences."),
  component: Settings,
});

function Settings() {
  const save = (e: React.FormEvent) => { e.preventDefault(); toast.info("Saving requires API connection."); };
  return (
    <>
      <PageHeader title="Profile settings" />
      <form onSubmit={save} className="grid gap-6 lg:grid-cols-3">
        <Panel className="lg:col-span-2" title="Personal information">
          <div className="mb-5 flex items-center gap-4"><Avatar initials="MB" size="lg" /><Button variant="outline" type="button">Change photo</Button></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[["Full name", "Michael Brown"], ["Email", "michael.b@example.com"], ["Phone", "+1 555 0142"], ["Date of birth", "1980-04-12"], ["Blood group", "O+"], ["City", "Springfield"]].map(([l, v]) => (
              <div key={l} className="space-y-2"><Label>{l}</Label><Input defaultValue={v} /></div>
            ))}
          </div>
          <Button type="submit" className="mt-6">Save changes</Button>
        </Panel>
        <Panel title="Notifications" className="lg:self-start">
          {["Email reminders", "SMS reminders", "Prescription updates"].map((l, i) => (
            <div key={l} className="flex items-center justify-between py-2"><Label>{l}</Label><Switch defaultChecked={i !== 1} /></div>
          ))}
        </Panel>
      </form>
    </>
  );
}
