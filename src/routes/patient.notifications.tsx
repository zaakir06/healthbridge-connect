import { createFileRoute } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { PageHeader } from "@/components/common";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { notifications } from "@/mocks/sample-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/patient/notifications")({
  head: () => seo("Notifications", "Updates on your appointments."),
  component: Notifications,
});

const icon = { success: CheckCircle2, info: Info, warning: AlertCircle };
const tone = { success: "bg-success-soft text-success", info: "bg-primary-soft text-primary", warning: "bg-warning-soft text-warning" };

function Notifications() {
  return (
    <>
      <PageHeader title="Notifications" actions={<Button variant="outline">Mark all as read</Button>} />
      <div className="divide-y overflow-hidden rounded-2xl border bg-card shadow-soft">
        {notifications.map((n) => {
          const Icon = icon[n.kind];
          return (
            <div key={n.id} className={cn("flex gap-4 p-4", !n.read && "bg-primary-soft/40")}>
              <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", tone[n.kind])}><Icon className="h-5 w-5" /></span>
              <div className="flex-1"><p className="font-medium">{n.title}</p><p className="text-sm text-muted-foreground">{n.body}</p></div>
              <div className="flex flex-col items-end gap-2"><span className="text-xs text-muted-foreground">{n.time}</span>{!n.read && <span className="h-2 w-2 rounded-full bg-primary" />}</div>
            </div>
          );
        })}
      </div>
    </>
  );
}
