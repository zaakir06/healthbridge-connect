import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { PageHeader, Panel } from "@/components/common";
import { DayPicker, SlotPicker } from "@/components/common/SlotPicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/doctor/availability")({
  head: () => seo("Availability", "Set working hours and appointment slots."),
  component: Availability,
});

const week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function Availability() {
  const [day, setDay] = useState(0);
  return (
    <>
      <PageHeader title="Availability & slots" description="Define your weekly hours and slot length." actions={<Button onClick={() => toast.info("Saving requires API connection.")}>Save schedule</Button>} />
      <div className="grid gap-6 lg:grid-cols-5">
        <Panel title="Weekly hours" className="lg:col-span-3">
          <div className="divide-y">
            {week.map((d, i) => (
              <div key={d} className="flex flex-wrap items-center gap-3 py-3">
                <Switch defaultChecked={i < 6} />
                <span className="w-28 font-medium">{d}</span>
                <Input type="time" defaultValue="09:00" className="w-32" disabled={i === 6} />
                <span className="text-muted-foreground">to</span>
                <Input type="time" defaultValue={i === 5 ? "13:00" : "18:30"} className="w-32" disabled={i === 6} />
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Slot settings" className="lg:col-span-2 lg:self-start">
          <div className="space-y-4">
            <div className="space-y-2"><Label>Slot duration</Label>
              <Select defaultValue="30"><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{["15", "20", "30", "45", "60"].map((m) => <SelectItem key={m} value={m}>{m} minutes</SelectItem>)}</SelectContent></Select>
            </div>
            <div className="space-y-2"><Label>Break between slots (min)</Label><Input type="number" defaultValue={0} /></div>
            <div className="flex items-center justify-between"><Label>Allow video consultations</Label><Switch defaultChecked /></div>
          </div>
        </Panel>
      </div>
      <Panel title="Preview generated slots" className="mt-6">
        <DayPicker value={day} onChange={setDay} />
        <p className="my-4 text-sm text-muted-foreground">Crossed-out slots are already booked.</p>
        <SlotPicker />
      </Panel>
    </>
  );
}
