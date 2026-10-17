import type { ReactNode } from "react";
import { Logo } from "./SiteChrome";

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 md:px-12">
        <Logo />
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="text-3xl font-semibold">{title}</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-gradient-brand lg:block">
        <div className="absolute inset-0 flex flex-col justify-end p-12 text-primary-foreground">
          <p className="font-display text-3xl font-semibold leading-snug">"Booking a specialist used to take weeks. With MediBook it took two minutes."</p>
          <p className="mt-4 opacity-80">— Priya N., patient</p>
        </div>
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-background/10" />
        <div className="absolute right-24 top-40 h-40 w-40 rounded-full bg-background/10" />
      </div>
    </div>
  );
}
