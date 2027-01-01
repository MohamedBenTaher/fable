import { AuthShell } from "@/components/auth-shell";

export function Maintenance() {
  return (
    <AuthShell
      title="Temporarily unavailable"
      description="Fable is down for maintenance. Try again in a little while."
    >
      <p className="text-sm text-muted-foreground">
        Your documents stay in your account.
      </p>
    </AuthShell>
  );
}
