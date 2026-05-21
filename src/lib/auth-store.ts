import { useEffect, useState } from "react";

export type Role = "citizen" | "admin";
export interface Session {
  role: Role;
  username: string;
}

const KEY = "nwup.session.v1";

export function loadSession(): Session | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function saveSession(s: Session | null) {
  if (typeof window === "undefined") return;
  if (s) localStorage.setItem(KEY, JSON.stringify(s));
  else localStorage.removeItem(KEY);
}

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setSession(loadSession());
    setReady(true);
  }, []);
  return {
    session,
    ready,
    login(s: Session) {
      saveSession(s);
      setSession(s);
    },
    logout() {
      saveSession(null);
      setSession(null);
    },
  };
}

export const CREDENTIALS: Record<Role, { username: string; password: string }> = {
  citizen: { username: "citizen", password: "user123" },
  admin: { username: "admin", password: "gov123" },
};
