import { useEffect, useState } from "react";

export interface Submission {
  id: string;
  schemeName: string;
  schemeSlug: string;
  fullName: string;
  nationalId: string; // 12-digit
  income: string;
  category: string;
  fileName?: string;
  fileType?: string;
  fileDataUrl?: string;
  createdAt: number;
}

const KEY = "nwup.submissions.v1";

function read(): Submission[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]") as Submission[];
  } catch {
    return [];
  }
}

function write(list: Submission[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new CustomEvent("nwup:submissions"));
}

export function useSubmissions() {
  const [list, setList] = useState<Submission[]>([]);
  useEffect(() => {
    setList(read());
    const h = () => setList(read());
    window.addEventListener("nwup:submissions", h);
    window.addEventListener("storage", h);
    return () => {
      window.removeEventListener("nwup:submissions", h);
      window.removeEventListener("storage", h);
    };
  }, []);
  return {
    submissions: list,
    add(s: Submission) {
      const next = [s, ...read()];
      write(next);
    },
  };
}

export function generateTxnId() {
  const r = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `GOV-${r}-SCH`;
}
