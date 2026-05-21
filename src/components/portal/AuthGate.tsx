import { useState, type FormEvent } from "react";
import { ShieldCheck, UserRound, Building2, Lock, KeyRound } from "lucide-react";
import { CREDENTIALS, type Role, type Session } from "@/lib/auth-store";
import { toast } from "sonner";

interface Props {
  onLogin: (s: Session) => void;
}

export function AuthGate({ onLogin }: Props) {
  const [role, setRole] = useState<Role>("citizen");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const c = CREDENTIALS[role];
    if (username.trim() === c.username && password === c.password) {
      onLogin({ role, username: c.username });
      toast.success(`Signed in as ${role === "admin" ? "Department Administrator" : "Citizen"}`);
    } else {
      setError("Invalid credentials for this role. Please try again.");
    }
  };

  const fill = () => {
    const c = CREDENTIALS[role];
    setUsername(c.username);
    setPassword(c.password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-[radial-gradient(circle_at_top_left,#1E3A8A_0%,transparent_45%),radial-gradient(circle_at_bottom_right,#0D9488_0%,transparent_50%),linear-gradient(180deg,#0B1220_0%,#0F172A_100%)]">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 mb-3">
            <ShieldCheck className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            National Welfare Unified Portal
          </h1>
          <p className="text-sm text-white/70 mt-1">
            Government of India · Secure Single-Window Access
          </p>
        </div>

        <div className="bg-card rounded-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] border border-border overflow-hidden">
          <div className="grid grid-cols-2 p-1 m-3 bg-muted rounded-xl">
            {(["citizen", "admin"] as Role[]).map((r) => {
              const active = role === r;
              const Icon = r === "citizen" ? UserRound : Building2;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setRole(r);
                    setUsername("");
                    setPassword("");
                    setError(null);
                  }}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    active
                      ? "bg-card text-primary shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {r === "citizen" ? "Citizen" : "Administrator"}
                </button>
              );
            })}
          </div>

          <form onSubmit={submit} className="px-6 pb-6 pt-2 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-foreground">
                {role === "citizen" ? "Citizen / User Account" : "Department Administrator"}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {role === "citizen"
                  ? "Search welfare schemes and submit applications."
                  : "Access the secure validation workspace."}
              </p>
            </div>

            <label className="block">
              <span className="text-xs font-medium text-foreground/80">Username</span>
              <div className="mt-1 relative">
                <UserRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-background border border-input text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder={role === "citizen" ? "citizen" : "admin"}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoComplete="username"
                />
              </div>
            </label>

            <label className="block">
              <span className="text-xs font-medium text-foreground/80">Password</span>
              <div className="mt-1 relative">
                <KeyRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="password"
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-background border border-input text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </div>
            </label>

            {error && (
              <div className="text-xs font-medium text-destructive bg-destructive/10 rounded-md px-3 py-2">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary text-primary-foreground py-2.5 text-sm font-semibold hover:opacity-95 transition shadow-[var(--shadow-elevated)]"
            >
              <Lock className="w-4 h-4" />
              Secure Sign-In
            </button>

            <button
              type="button"
              onClick={fill}
              className="w-full text-[11px] text-muted-foreground hover:text-foreground transition"
            >
              Use demo credentials for {role}
            </button>
          </form>
        </div>

        <p className="text-center text-[11px] text-white/60 mt-4">
          Protected portal · All access is monitored and logged.
        </p>
      </div>
    </div>
  );
}
