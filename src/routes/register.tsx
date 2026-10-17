import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { AuthShell } from "@/components/site/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/register")({
  head: () => seo("Create account", "Join MediBook as a patient or doctor."),
  component: Register,
});

function Register() {
  const [role, setRole] = useState("patient");
  return (
    <AuthShell title="Create your account" subtitle="Get started in less than a minute.">
      <Tabs value={role} onValueChange={setRole} className="mb-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="patient">I'm a patient</TabsTrigger>
          <TabsTrigger value="doctor">I'm a doctor</TabsTrigger>
        </TabsList>
      </Tabs>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          // TODO: api.post(endpoints.auth.register, payload)
          toast.info("Registration isn't connected yet — hook up your API to enable it.");
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2"><Label>First name</Label><Input required /></div>
          <div className="space-y-2"><Label>Last name</Label><Input required /></div>
        </div>
        <div className="space-y-2"><Label>Email</Label><Input type="email" required /></div>
        <div className="space-y-2"><Label>Phone</Label><Input type="tel" /></div>
        {role === "doctor" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2"><Label>Specialty</Label><Input placeholder="e.g. Cardiology" /></div>
            <div className="space-y-2"><Label>License number</Label><Input placeholder="MD-000000" /></div>
          </div>
        )}
        <div className="space-y-2"><Label>Password</Label><Input type="password" required minLength={8} /></div>
        <Button type="submit" className="w-full" size="lg">Create account</Button>
        {role === "doctor" && <p className="text-xs text-muted-foreground">Doctor accounts are reviewed by our team before going live.</p>}
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">Already registered? <Link to="/login" className="font-medium text-primary">Log in</Link></p>
    </AuthShell>
  );
}
