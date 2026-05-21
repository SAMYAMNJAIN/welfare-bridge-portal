import schemes from "@/data/schemes.json";

export interface Scheme {
  name: string;
  slug: string;
  details: string;
  benefits: string;
  eligibility: string;
  application: string;
  documents: string;
  level: string;
  category: string;
  tags: string;
}

export const ALL_SCHEMES: Scheme[] = schemes as Scheme[];

export function searchSchemes(query: string, limit = 30): Scheme[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  const scored: Array<{ s: Scheme; score: number }> = [];
  for (const s of ALL_SCHEMES) {
    const hay = (
      s.name +
      " " +
      s.category +
      " " +
      s.tags +
      " " +
      s.details +
      " " +
      s.benefits
    ).toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (s.name.toLowerCase().includes(t)) score += 5;
      if (s.tags.toLowerCase().includes(t)) score += 3;
      if (s.category.toLowerCase().includes(t)) score += 2;
      if (hay.includes(t)) score += 1;
    }
    if (score > 0) scored.push({ s, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((x) => x.s);
}

export function getCategoryGroups() {
  const map = new Map<string, number>();
  for (const s of ALL_SCHEMES) {
    const cats = (s.category || "Uncategorized").split(",").map((c) => c.trim()).filter(Boolean);
    for (const c of cats) map.set(c, (map.get(c) || 0) + 1);
  }
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}
