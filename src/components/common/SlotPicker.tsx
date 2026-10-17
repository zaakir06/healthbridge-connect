import { cn } from "@/lib/utils";
import { bookedSlots, timeSlots } from "@/mocks/sample-data";

export function DayPicker({ value, onChange }: { value: number; onChange: (i: number) => void }) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(2026, 9, 19 + i);
    return { wd: d.toLocaleDateString("en-US", { weekday: "short" }), day: d.getDate() };
  });
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {days.map((d, i) => (
        <button key={i} type="button" onClick={() => onChange(i)}
          className={cn("flex min-w-16 flex-col items-center rounded-xl border px-3 py-2 transition",
            value === i ? "border-primary bg-primary text-primary-foreground shadow-soft" : "bg-card hover:border-primary/40")}>
          <span className="text-xs opacity-80">{d.wd}</span>
          <span className="text-lg font-semibold">{d.day}</span>
        </button>
      ))}
    </div>
  );
}

export function SlotPicker({ value, onChange }: { value?: string; onChange?: (s: string) => void }) {
  return (
    <div className="space-y-4">
      {Object.entries(timeSlots).map(([period, slots]) => (
        <div key={period}>
          <p className="mb-2 text-sm font-medium text-muted-foreground">{period}</p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
            {slots.map((s) => {
              const booked = bookedSlots.includes(s);
              return (
                <button key={s} type="button" disabled={booked} onClick={() => onChange?.(s)}
                  className={cn("rounded-lg border px-2 py-2 text-sm font-medium transition",
                    booked && "cursor-not-allowed bg-muted text-muted-foreground line-through",
                    !booked && value === s && "border-primary bg-primary-soft text-primary ring-2 ring-primary/30",
                    !booked && value !== s && "bg-card hover:border-primary/40")}>
                  {s}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
