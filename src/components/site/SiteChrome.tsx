import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { HeartPulse, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-brand text-primary-foreground shadow-soft">
        <HeartPulse className="h-5 w-5" />
      </span>
      <span className="font-display text-lg font-semibold">MediBook</span>
    </Link>
  );
}

const links = [
  { label: "Find doctors", to: "/patient/doctors" },
  { label: "For doctors", to: "/doctor" },
  { label: "Admin", to: "/admin" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <Logo />
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm text-muted-foreground transition hover:text-foreground">{l.label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" asChild><Link to="/login">Log in</Link></Button>
          <Button asChild><Link to="/register">Get started</Link></Button>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="border-t px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => <Link key={l.to} to={l.to} className="text-sm">{l.label}</Link>)}
            <div className="flex gap-2 pt-2">
              <Button variant="outline" asChild className="flex-1"><Link to="/login">Log in</Link></Button>
              <Button asChild className="flex-1"><Link to="/register">Get started</Link></Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-muted-foreground">Book trusted doctors in minutes. Care that fits your schedule.</p>
        </div>
        {[
          { h: "Patients", items: ["Find a doctor", "Specialties", "Video consults"] },
          { h: "Doctors", items: ["Join MediBook", "Manage availability", "Prescriptions"] },
          { h: "Company", items: ["About", "Privacy", "Contact"] },
        ].map((c) => (
          <div key={c.h}>
            <h4 className="mb-3 text-sm font-semibold">{c.h}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="border-t py-5 text-center text-xs text-muted-foreground">© 2026 MediBook. All rights reserved.</div>
    </footer>
  );
}
