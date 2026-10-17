import { Download, Pill } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { prescriptions } from "@/mocks/sample-data";

export function PrescriptionCard({ rx, who }: { rx: (typeof prescriptions)[number]; who: "doctor" | "patient" }) {
  return (
    <article className="rounded-2xl border bg-card p-5 shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-muted-foreground">{rx.id} · {rx.date}</p>
          <h3 className="mt-1 text-lg font-semibold">{rx.diagnosis}</h3>
          <p className="text-sm text-muted-foreground">{who === "doctor" ? rx.doctor : rx.patient}</p>
        </div>
        <Button variant="outline" size="sm"><Download className="h-4 w-4" /> PDF</Button>
      </div>
      <ul className="mt-4 space-y-2">
        {rx.medicines.map((m) => (
          <li key={m.name} className="flex items-start gap-3 rounded-xl bg-muted/60 p-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-secondary-soft text-secondary"><Pill className="h-4 w-4" /></span>
            <div className="text-sm"><p className="font-medium">{m.name}</p><p className="text-muted-foreground">{m.dosage} · {m.frequency} · {m.duration}</p></div>
          </li>
        ))}
      </ul>
      {rx.notes && <p className="mt-4 text-sm text-muted-foreground"><strong className="text-foreground">Notes:</strong> {rx.notes}</p>}
    </article>
  );
}
