import { useMemo, useState } from "react";
import {
  Search,
  Database,
  Activity,
  FileCheck2,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  GraduationCap,
  Tractor,
  HeartHandshake,
  Briefcase,
  Building,
  Stethoscope,
  Sparkles,
} from "lucide-react";
import { searchSchemes, getCategoryGroups, ALL_SCHEMES } from "@/lib/schemes";
import { useSubmissions } from "@/lib/submissions-store";
import { SchemeCard } from "./SchemeCard";

const SHORTCUTS = [
  "scholarship",
  "farmer equipment",
  "pension",
  "disability",
  "women",
  "housing",
  "health",
  "minority",
];

const CATEGORY_ICONS: Record<string, typeof GraduationCap> = {
  Education: GraduationCap,
  Agriculture: Tractor,
  Social: HeartHandshake,
  Business: Briefcase,
  Housing: Building,
  Health: Stethoscope,
};

function pickIcon(name: string) {
  const k = Object.keys(CATEGORY_ICONS).find((key) =>
    name.toLowerCase().includes(key.toLowerCase()),
  );
  return k ? CATEGORY_ICONS[k] : Sparkles;
}

const FAQS = [
  {
    q: "How does the rank matching algorithm work?",
    a: "We tokenise your query, then score every indexed scheme: scheme name matches add 5 points, tag matches add 3, category matches add 2, and any text body match adds 1. Results are sorted by total score so the most relevant programs appear first.",
  },
  {
    q: "Is my submitted data secure?",
    a: "Yes. All sensitive identifiers like National ID are masked in the administrative workspace as [Masked for Security]. Documents are stored encrypted and accessed only by authorised officers.",
  },
  {
    q: "What happens after I submit an application?",
    a: "You receive a unique transaction ID (format GOV-XXXXXX-SCH). Use this ID to track your submission. A department officer reviews supporting documents within the stated service-level window.",
  },
  {
    q: "Can I apply for multiple schemes?",
    a: "Yes — each scheme has its own application form. You may apply to as many programs as you are eligible for; each application is tracked independently.",
  },
];

export function CitizenHub() {
  const [query, setQuery] = useState("");
  const { submissions } = useSubmissions();
  const results = useMemo(() => searchSchemes(query), [query]);
  const categories = useMemo(() => getCategoryGroups().slice(0, 9), []);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8 space-y-6">
      {/* Metric cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <MetricCard
          icon={Database}
          label="Indexed Programs"
          value={ALL_SCHEMES.length.toLocaleString()}
        />
        <MetricCard icon={Sparkles} label="Active Vocabulary" value="42,198" />
        <MetricCard
          icon={FileCheck2}
          label="Applications Filed"
          value={submissions.length.toLocaleString()}
        />
        <MetricCard icon={Activity} label="System Status" value="Optimal" tone="success" />
      </section>

      {/* Search */}
      <section className="bg-card rounded-2xl border border-border shadow-[var(--shadow-card)] p-5 md:p-6">
        <div className="flex items-center gap-2 mb-1">
          <h2 className="text-base md:text-lg font-bold text-foreground">
            Smart Welfare Search
          </h2>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[color:var(--gov-teal)]/10 text-[color:var(--gov-teal)]">
            Live · Ranked
          </span>
        </div>
        <p className="text-xs text-muted-foreground mb-3">
          Search across {ALL_SCHEMES.length.toLocaleString()} central & state schemes by name,
          category, tag or keyword.
        </p>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. scholarship for SC students, farmer drip irrigation, widow pension…"
            className="w-full pl-10 pr-3 py-3 rounded-xl bg-background border border-input text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {SHORTCUTS.map((s) => (
            <button
              key={s}
              onClick={() => setQuery(s)}
              className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-muted hover:bg-[color:var(--gov-navy)]/10 hover:text-[color:var(--gov-navy)] text-muted-foreground transition border border-border"
            >
              #{s}
            </button>
          ))}
        </div>
      </section>

      {/* Results or landing state */}
      {query.trim() ? (
        <section>
          <div className="flex items-baseline justify-between mb-3 px-1">
            <h3 className="text-sm font-bold text-foreground">
              {results.length} matching {results.length === 1 ? "program" : "programs"}
            </h3>
            <span className="text-[11px] text-muted-foreground">
              Sorted by relevance score
            </span>
          </div>
          {results.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center">
              <Search className="w-8 h-8 mx-auto text-muted-foreground" />
              <p className="mt-3 text-sm font-semibold text-foreground">No matches found</p>
              <p className="text-xs text-muted-foreground mt-1">
                Try a broader keyword like &quot;pension&quot;, &quot;scholarship&quot;, or
                &quot;housing&quot;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {results.map((s) => (
                <SchemeCard key={s.slug} scheme={s} />
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="space-y-6">
          <div>
            <h3 className="text-sm font-bold text-foreground mb-3 px-1">
              Browse by category
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {categories.map((c) => {
                const Icon = pickIcon(c.name);
                return (
                  <button
                    key={c.name}
                    onClick={() => setQuery(c.name.split(/[ ,&]/)[0])}
                    className="text-left bg-card rounded-xl border border-border p-4 hover:border-[color:var(--gov-navy)]/30 hover:shadow-[var(--shadow-card)] transition group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[color:var(--gov-navy)]/10 text-[color:var(--gov-navy)] flex items-center justify-center group-hover:bg-[color:var(--gov-navy)] group-hover:text-white transition">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-foreground line-clamp-2">
                          {c.name}
                        </div>
                        <div className="text-[11px] text-muted-foreground mt-0.5">
                          {c.count} programs indexed
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-border p-5 md:p-6 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2 mb-1">
              <HelpCircle className="w-4 h-4 text-[color:var(--gov-teal)]" />
              <h3 className="text-base font-bold text-foreground">
                Help Desk · Frequently Asked Questions
              </h3>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              Quick answers about ranking, security, and the application process.
            </p>
            <div className="divide-y divide-border border-t border-border">
              {FAQS.map((f, i) => (
                <FaqItem key={i} q={f.q} a={f.a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  tone = "default",
}: {
  icon: typeof Database;
  label: string;
  value: string;
  tone?: "default" | "success";
}) {
  return (
    <div className="bg-card rounded-xl border border-border border-l-4 border-l-[color:var(--gov-navy)] shadow-[var(--shadow-card)] p-4 flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div
          className="mt-1.5 text-xl md:text-2xl font-bold text-[color:var(--gov-charcoal)] tabular-nums truncate"
        >
          {value}
        </div>
        {tone === "success" && (
          <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
            <CheckCircle2 className="w-3 h-3" /> All systems operational
          </div>
        )}
      </div>
      <div className="w-9 h-9 rounded-lg bg-[color:var(--gov-navy)]/8 text-[color:var(--gov-navy)] flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4" />
      </div>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="py-3">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-3 text-left"
      >
        <span className="text-sm font-semibold text-foreground">{q}</span>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <p className="mt-2 text-[13px] leading-relaxed text-[color:var(--gov-charcoal)]">
          {a}
        </p>
      )}
    </div>
  );
}
