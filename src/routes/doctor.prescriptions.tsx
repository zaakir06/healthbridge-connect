import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/common";
import { PrescriptionCard } from "@/components/common/PrescriptionCard";
import { Button } from "@/components/ui/button";
import { prescriptions } from "@/mocks/sample-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/doctor/prescriptions")({
  head: () => seo("Prescriptions", "Prescriptions you've issued."),
  component: () => (
    <>
      <PageHeader title="Prescriptions" description="Prescriptions you've issued to patients." actions={<Button asChild><Link to="/doctor/appointments">New from appointment</Link></Button>} />
      <div className="grid gap-5 lg:grid-cols-2">{prescriptions.map((rx) => <PrescriptionCard key={rx.id} rx={rx} who="patient" />)}</div>
    </>
  ),
});
