import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/common";
import { PrescriptionCard } from "@/components/common/PrescriptionCard";
import { prescriptions } from "@/mocks/sample-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/patient/prescriptions")({
  head: () => seo("Prescriptions", "Your prescriptions from doctors."),
  component: () => (
    <>
      <PageHeader title="Prescriptions" description="Medicines and notes from your doctors." />
      <div className="grid gap-5 lg:grid-cols-2">{prescriptions.map((rx) => <PrescriptionCard key={rx.id} rx={rx} who="doctor" />)}</div>
    </>
  ),
});
