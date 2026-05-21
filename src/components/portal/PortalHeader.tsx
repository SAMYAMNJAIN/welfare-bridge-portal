import { Landmark, LogOut, UserRound, Building2 } from "lucide-react";
import type { Session } from "@/lib/auth-store";

interface Props {
  session: Session;
  onLogout: () => void;
}

export function PortalHeader({ session, onLogout }: Props) {
  return (
    <header className="relative overflow-hidden">
      <div
        className="px-4 md:px-8 py-5 text-white"
        style={{ background: "var(--gradient-banner)" }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <div className="text-base md:text-lg font-bold tracking-tight leading-tight">
                🏛️ NATIONAL WELFARE UNIFIED PORTAL
              </div>
              <div className="text-[11px] md:text-xs text-white/80">
                Single-Window Access · Government of India
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs">
              {session.role === "admin" ? (
                <Building2 className="w-3.5 h-3.5" />
              ) : (
                <UserRound className="w-3.5 h-3.5" />
              )}
              <span className="font-medium">
                {session.role === "admin" ? "Administrator" : "Citizen"} · {session.username}
              </span>
            </div>
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-white text-[color:var(--gov-navy)] hover:bg-white/90 transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
