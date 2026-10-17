import type { ReactNode } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { EmptyState, StatusBadge } from "@/components/common";
import type { Appointment } from "@/mocks/sample-data";

export function AppointmentsTable({ rows, show = "doctor", action }: { rows: Appointment[]; show?: "doctor" | "patient" | "both"; action?: (a: Appointment) => ReactNode }) {
  if (!rows.length) return <EmptyState title="No appointments" description="Nothing to show here yet." />;
  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-soft">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/60">
              <TableHead>ID</TableHead>
              {show !== "patient" && <TableHead>Doctor</TableHead>}
              {show !== "doctor" && <TableHead>Patient</TableHead>}
              <TableHead>Date & time</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Fee</TableHead>
              <TableHead>Status</TableHead>
              {action && <TableHead className="text-right">Action</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((a) => (
              <TableRow key={a.id}>
                <TableCell className="font-mono text-xs text-muted-foreground">{a.id}</TableCell>
                {show !== "patient" && <TableCell><p className="font-medium">{a.doctor}</p><p className="text-xs text-muted-foreground">{a.specialty}</p></TableCell>}
                {show !== "doctor" && <TableCell className="font-medium">{a.patient}</TableCell>}
                <TableCell className="whitespace-nowrap">{a.date} · {a.time}</TableCell>
                <TableCell>{a.type}</TableCell>
                <TableCell>${a.fee}</TableCell>
                <TableCell><StatusBadge status={a.status} /></TableCell>
                {action && <TableCell className="text-right">{action(a)}</TableCell>}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
