import type { ComponentType, ReactNode } from "react";
import { AlertTriangle, Inbox, Loader2, Star, MapPin, Briefcase } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { Doctor } from "@/mocks/sample-data";

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-foreground md:text-3xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ title, action, children, className }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-2xl border bg-card p-5 shadow-soft", className)}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-2">
          {title && <h2 className="text-base font-semibold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

const toneMap = {
  primary: "bg-primary-soft text-primary",
  secondary: "bg-secondary-soft text-secondary",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  destructive: "bg-destructive-soft text-destructive",
  muted: "bg-muted text-muted-foreground",
} as const;
export type Tone = keyof typeof toneMap;

export function StatCard({ label, value, hint, icon: Icon, tone = "primary" }: { label: string; value: string; hint?: string; icon: ComponentType<{ className?: string }>; tone?: Tone }) {
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-soft">
      <div className="flex items-start justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <span className={cn("grid h-10 w-10 place-items-center rounded-xl", toneMap[tone])}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-2 font-display text-3xl font-semibold">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const s = status.toLowerCase();
  const tone: Tone =
    s === "upcoming" || s === "confirmed" ? "primary"
    : s === "completed" || s === "active" || s === "approved" ? "success"
    : s === "pending" ? "warning"
    : s === "cancelled" || s === "suspended" || s === "rejected" ? "destructive"
    : "muted";
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", toneMap[tone])}>{status}</span>;
}

export function Avatar({ initials, size = "md", tone = "primary" }: { initials: string; size?: "sm" | "md" | "lg" | "xl"; tone?: Tone }) {
  const sizes = { sm: "h-8 w-8 text-xs", md: "h-10 w-10 text-sm", lg: "h-14 w-14 text-lg", xl: "h-24 w-24 text-2xl" };
  return <span className={cn("grid shrink-0 place-items-center rounded-full font-semibold", sizes[size], toneMap[tone])}>{initials}</span>;
}

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-muted/50 px-6 py-12 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-primary-soft text-primary"><Inbox className="h-6 w-6" /></span>
      <h3 className="mt-4 font-semibold">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ErrorState({ title = "Something went wrong", description, onRetry }: { title?: string; description?: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-destructive/20 bg-destructive-soft px-6 py-10 text-center">
      <AlertTriangle className="h-8 w-8 text-destructive" />
      <h3 className="mt-3 font-semibold">{title}</h3>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      {onRetry && <Button variant="outline" className="mt-4" onClick={onRetry}>Try again</Button>}
    </div>
  );
}

export function LoadingState({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
      <Loader2 className="h-5 w-5 animate-spin text-primary" /> {label}
    </div>
  );
}

export function SampleDataNotice() {
  return (
    <div className="mb-6 rounded-xl border border-warning/30 bg-warning-soft px-4 py-2.5 text-xs text-foreground">
      <strong>Preview mode:</strong> showing sample data. Actions are not saved until your API is connected.
    </div>
  );
}

export function DoctorCard({ doctor, basePath = "/patient/doctors" }: { doctor: Doctor; basePath?: "/patient/doctors" }) {
  return (
    <div className="group flex flex-col rounded-2xl border bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift">
      <div className="flex items-start gap-4">
        <Avatar initials={doctor.initials} size="lg" tone={doctor.id.charCodeAt(1) % 2 ? "primary" : "secondary"} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold">{doctor.name}</h3>
          <p className="text-sm text-primary">{doctor.specialty}</p>
          <div className="mt-1 flex items-center gap-1 text-sm">
            <Star className="h-4 w-4 fill-warning text-warning" />
            <span className="font-medium">{doctor.rating}</span>
            <span className="text-muted-foreground">({doctor.reviews})</span>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-1.5 text-sm text-muted-foreground">
        <p className="flex items-center gap-2"><Briefcase className="h-4 w-4" />{doctor.experience} yrs · {doctor.hospital}</p>
        <p className="flex items-center gap-2"><MapPin className="h-4 w-4" />{doctor.location}</p>
      </div>
      <div className="mt-5 flex items-center justify-between border-t pt-4">
        <div>
          <p className="text-xs text-muted-foreground">Consultation</p>
          <p className="font-semibold">${doctor.fee}</p>
        </div>
        <Button asChild size="sm">
          <Link to={`${basePath}/$id`} params={{ id: doctor.id }}>View profile</Link>
        </Button>
      </div>
    </div>
  );
}
