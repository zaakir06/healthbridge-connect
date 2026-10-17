import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { AuthShell } from "@/components/site/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/login")({
  head: () => seo("Log in", "Log in to manage your appointments."),
  component: Login,
});

function Login() {
  const [role, setRole] = useState("patient");
  return (
    <AuthShell title="Welcome back" subtitle="Log in to your MediBook account.">
      <Tabs value={role} onValueChange={setRole} className="mb-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="patient">Patient</TabsTrigger>
          <TabsTrigger value="doctor">Doctor</TabsTrigger>
          <TabsTrigger value="admin">Admin</TabsTrigger>
        </TabsList>
      </Tabs>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          // TODO: api.post(endpoints.auth.login, { email, password, role })
          toast.info("Login isn't connected yet — hook up your API to enable it.");
        }}
      >
        <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="you@example.com" required /></div>
        <div className="space-y-2">
          <div className="flex justify-between"><Label htmlFor="pw">Password</Label><a className="text-sm text-primary" href="#">Forgot?</a></div>
          <Input id="pw" type="password" required />
        </div>
        <Button type="submit" className="w-full" size="lg">Log in</Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        Preview a portal: <Link to="/patient" className="text-primary">Patient</Link> · <Link to="/doctor" className="text-primary">Doctor</Link> · <Link to="/admin" className="text-primary">Admin</Link>
      </p>
      <p className="mt-6 text-center text-sm text-muted-foreground">No account? <Link to="/register" className="font-medium text-primary">Create one</Link></p>
    </AuthShell>
  );
}
