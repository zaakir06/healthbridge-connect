import { createFileRoute, Link } from "@tanstack/react-router";
import * as Icons from "lucide-react";
import { CalendarCheck, MapPin, Search, ShieldCheck, Star, UserSearch, Video } from "lucide-react";
import { Navbar, Footer } from "@/components/site/SiteChrome";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DoctorCard } from "@/components/common";
import { doctors, specialties } from "@/mocks/sample-data";
import { seo } from "@/lib/seo";
import hero from "@/assets/hero-doctor.jpg";

export const Route = createFileRoute("/")({
  head: () => seo("Book trusted doctors online", "Search verified doctors by specialty, see real availability, and book appointments in minutes."),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* Hero */}
      <section className="bg-gradient-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary-soft px-3 py-1 text-xs font-medium text-secondary">
              <ShieldCheck className="h-4 w-4" /> 250+ verified specialists
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
              Care that fits <span className="text-gradient-brand">your schedule.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Find the right doctor, compare fees and availability, and book in-person or video visits in under a minute.
            </p>
            <div className="mt-8 rounded-2xl border bg-card p-2 shadow-lift">
              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input className="h-12 border-0 pl-9 shadow-none focus-visible:ring-0" placeholder="Doctor, specialty or condition" />
                </div>
                <div className="relative flex-1 sm:border-l">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input className="h-12 border-0 pl-9 shadow-none focus-visible:ring-0" placeholder="Location" />
                </div>
                <Button size="lg" className="h-12 px-8" asChild><Link to="/patient/doctors">Search</Link></Button>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-warning text-warning" /> 4.9 average rating</span>
              <span>50k+ appointments booked</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-brand opacity-15 blur-2xl" />
            <img src={hero} alt="Smiling doctor in a modern clinic" width={1024} height={1152} className="relative aspect-[4/4.5] w-full rounded-[2rem] object-cover shadow-lift" />
            <div className="absolute -left-4 bottom-8 flex items-center gap-3 rounded-2xl border bg-card p-3 shadow-lift">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-success-soft text-success"><CalendarCheck className="h-5 w-5" /></span>
              <div><p className="text-sm font-semibold">Appointment confirmed</p><p className="text-xs text-muted-foreground">Today, 10:30 AM</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div><h2 className="text-3xl font-semibold">Browse by specialty</h2><p className="mt-2 text-muted-foreground">Expert care across every field.</p></div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {specialties.map((s) => {
            const Icon = Icons[s.icon] as Icons.LucideIcon;
            return (
              <Link key={s.name} to="/patient/doctors" className="group rounded-2xl border bg-card p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary transition group-hover:bg-gradient-brand group-hover:text-primary-foreground"><Icon className="h-6 w-6" /></span>
                <p className="mt-4 font-semibold">{s.name}</p>
                <p className="text-sm text-muted-foreground">{s.count} doctors</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-muted/50 py-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mb-8 flex items-end justify-between">
            <div><h2 className="text-3xl font-semibold">Featured doctors</h2><p className="mt-2 text-muted-foreground">Top-rated by patients this month.</p></div>
            <Button variant="outline" asChild className="hidden sm:inline-flex"><Link to="/patient/doctors">View all</Link></Button>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.slice(0, 3).map((d) => <DoctorCard key={d.id} doctor={d} />)}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <h2 className="text-center text-3xl font-semibold">How it works</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { icon: UserSearch, t: "Find your doctor", d: "Filter by specialty, fee, rating and location." },
            { icon: CalendarCheck, t: "Pick a time slot", d: "See live availability and choose what suits you." },
            { icon: Video, t: "Get care", d: "Visit the clinic or join a secure video consultation." },
          ].map((s, i) => (
            <div key={s.t} className="relative rounded-2xl border bg-card p-6 shadow-soft">
              <span className="absolute right-5 top-5 font-display text-4xl font-semibold text-muted">0{i + 1}</span>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-secondary-soft text-secondary"><s.icon className="h-6 w-6" /></span>
              <h3 className="mt-4 text-lg font-semibold">{s.t}</h3>
              <p className="mt-1 text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-brand p-8 text-primary-foreground md:flex-row md:items-center md:p-12">
          <div><h2 className="text-3xl font-semibold">Are you a doctor?</h2><p className="mt-2 opacity-90">Join MediBook and manage your practice with ease.</p></div>
          <Button size="lg" variant="secondary" asChild className="bg-background text-primary hover:bg-background/90"><Link to="/register">Join as a doctor</Link></Button>
        </div>
      </section>
      <Footer />
    </div>
  );
}
