import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { DoctorCard, EmptyState, PageHeader } from "@/components/common";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { doctors, specialties } from "@/mocks/sample-data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/patient/doctors/")({
  head: () => seo("Find doctors", "Search doctors by specialty, rating and fee."),
  component: BrowseDoctors,
});

function BrowseDoctors() {
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState("all");
  const [sort, setSort] = useState("rating");
  const list = useMemo(() => {
    const r = doctors.filter((d) => (spec === "all" || d.specialty === spec) && (d.name + d.specialty).toLowerCase().includes(q.toLowerCase()));
    return [...r].sort((a, b) => (sort === "rating" ? b.rating - a.rating : sort === "fee" ? a.fee - b.fee : b.experience - a.experience));
  }, [q, spec, sort]);
  return (
    <>
      <PageHeader title="Find a doctor" description={`${list.length} doctors available`} />
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border bg-card p-3 shadow-soft md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or specialty" className="pl-9" />
        </div>
        <Select value={spec} onValueChange={setSpec}>
          <SelectTrigger className="md:w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All specialties</SelectItem>
            {specialties.map((s) => <SelectItem key={s.name} value={s.name}>{s.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger className="md:w-44"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="rating">Top rated</SelectItem>
            <SelectItem value="fee">Lowest fee</SelectItem>
            <SelectItem value="exp">Most experienced</SelectItem>
          </SelectContent>
        </Select>
      </div>
      {list.length ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{list.map((d) => <DoctorCard key={d.id} doctor={d} />)}</div>
      ) : (
        <EmptyState title="No doctors match your search" description="Try a different specialty or keyword." action={<Button variant="outline" onClick={() => { setQ(""); setSpec("all"); }}>Clear filters</Button>} />
      )}
    </>
  );
}
