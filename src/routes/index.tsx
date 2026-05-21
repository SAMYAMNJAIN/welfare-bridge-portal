import { createFileRoute } from "@tanstack/react-router";
import { useSession } from "@/lib/auth-store";
import { AuthGate } from "@/components/portal/AuthGate";
import { PortalHeader } from "@/components/portal/PortalHeader";
import { CitizenHub } from "@/components/portal/CitizenHub";
import { AdminWorkspace } from "@/components/portal/AdminWorkspace";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { session, ready, login, logout } = useSession();

  if (!ready) {
    return <div className="min-h-screen bg-background" />;
  }

  if (!session) {
    return <AuthGate onLogin={login} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <PortalHeader session={session} onLogout={logout} />
      {session.role === "citizen" ? <CitizenHub /> : <AdminWorkspace />}
    </div>
  );
}
