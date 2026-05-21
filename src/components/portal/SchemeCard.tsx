import { useState, type FormEvent, type DragEvent, type ChangeEvent } from "react";
import {
  FileText,
  CheckSquare,
  Send,
  ExternalLink,
  UploadCloud,
  Building2,
  Layers,
  Coins,
} from "lucide-react";
import type { Scheme } from "@/lib/schemes";
import { useSubmissions, generateTxnId } from "@/lib/submissions-store";
import { toast } from "sonner";
import confetti from "canvas-confetti";

type Tab = "info" | "eligibility" | "apply";

const CATEGORIES = [
  "General",
  "OBC",
  "SC",
  "ST",
  "EWS",
  "Minority",
  "Differently Abled",
];

export function SchemeCard({ scheme }: { scheme: Scheme }) {
  const [tab, setTab] = useState<Tab>("info");
  const [fullName, setFullName] = useState("");
  const [nationalId, setNationalId] = useState("");
  const [income, setIncome] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [file, setFile] = useState<{ name: string; type: string; dataUrl: string } | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const { add } = useSubmissions();

  const handleFiles = async (files: FileList | null) => {
    const f = files?.[0];
    if (!f) return;
    if (f.size > 4 * 1024 * 1024) {
      toast.error("File too large. Max 4 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setFile({ name: f.name, type: f.type, dataUrl: reader.result as string });
    };
    reader.readAsDataURL(f);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) return toast.error("Enter a valid full name.");
    if (!/^\d{12}$/.test(nationalId)) return toast.error("National ID must be exactly 12 digits.");
    if (!income || Number(income) < 0) return toast.error("Enter a valid annual income.");

    const id = generateTxnId();
    add({
      id,
      schemeName: scheme.name,
      schemeSlug: scheme.slug,
      fullName: fullName.trim(),
      nationalId,
      income,
      category,
      fileName: file?.name,
      fileType: file?.type,
      fileDataUrl: file?.dataUrl,
      createdAt: Date.now(),
    });

    toast.success("Application submitted successfully", {
      description: `Your transaction ID: ${id}`,
    });

    // Confetti balloons
    const end = Date.now() + 1200;
    const colors = ["#1E3A8A", "#0D9488", "#F59E0B", "#10B981"];
    (function frame() {
      confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0 }, colors });
      confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();

    setFullName("");
    setNationalId("");
    setIncome("");
    setCategory(CATEGORIES[0]);
    setFile(null);
  };

  const onDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <article className="bg-card rounded-xl border border-border shadow-[var(--shadow-card)] overflow-hidden">
      <header className="px-5 pt-5 pb-4 border-b border-border">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-bold text-foreground leading-snug line-clamp-2">
              {scheme.name}
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {scheme.level && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[color:var(--gov-navy)]/10 text-[color:var(--gov-navy)]">
                  <Building2 className="w-3 h-3" /> {scheme.level}
                </span>
              )}
              {scheme.category &&
                scheme.category
                  .split(",")
                  .slice(0, 2)
                  .map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[color:var(--gov-teal)]/10 text-[color:var(--gov-teal)]"
                    >
                      <Layers className="w-3 h-3" /> {c.trim()}
                    </span>
                  ))}
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-1 p-1 bg-muted rounded-lg">
          {(
            [
              { id: "info", label: "Description & Provisions", icon: FileText },
              { id: "eligibility", label: "Eligibility", icon: CheckSquare },
              { id: "apply", label: "Apply", icon: Send },
            ] as { id: Tab; label: string; icon: typeof FileText }[]
          ).map((t) => {
            const active = tab === t.id;
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-md text-[11px] font-semibold transition ${
                  active
                    ? "bg-card text-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <div className="p-5">
        {tab === "info" && (
          <div className="space-y-3">
            <div className="rounded-lg bg-[color:var(--gov-navy)]/5 border border-[color:var(--gov-navy)]/10 p-4">
              <h4 className="text-xs font-bold text-[color:var(--gov-navy)] uppercase tracking-wide mb-1.5">
                Program Details
              </h4>
              <p className="text-[13px] leading-relaxed text-[color:var(--gov-charcoal)]">
                {scheme.details || "No details available."}
              </p>
            </div>
            <div className="rounded-lg bg-[color:var(--gov-teal)]/5 border border-[color:var(--gov-teal)]/15 p-4">
              <h4 className="text-xs font-bold text-[color:var(--gov-teal)] uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5" /> Financial Benefits
              </h4>
              <p className="text-[13px] leading-relaxed text-[color:var(--gov-charcoal)]">
                {scheme.benefits || "Benefits information not available."}
              </p>
            </div>
          </div>
        )}

        {tab === "eligibility" && (
          <div className="space-y-3">
            <div className="rounded-lg bg-muted/60 border border-border p-4">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wide mb-1.5">
                Validation Criteria
              </h4>
              <p className="text-[13px] leading-relaxed text-[color:var(--gov-charcoal)]">
                {scheme.eligibility || "Eligibility details not specified."}
              </p>
            </div>
            <div className="rounded-lg bg-amber-50 border border-amber-200 p-4">
              <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wide mb-1.5">
                Required Documents
              </h4>
              <p className="text-[13px] leading-relaxed text-amber-950">
                {scheme.documents || "Document list not specified."}
              </p>
            </div>
          </div>
        )}

        {tab === "apply" && (
          <form onSubmit={submit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label className="block">
                <span className="text-[11px] font-semibold text-foreground/80">Full Name</span>
                <input
                  className="mt-1 w-full px-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="As per official records"
                  required
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-semibold text-foreground/80">
                  National ID (12-digit)
                </span>
                <input
                  className="mt-1 w-full px-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring tracking-wider"
                  value={nationalId}
                  onChange={(e) =>
                    setNationalId(e.target.value.replace(/\D/g, "").slice(0, 12))
                  }
                  placeholder="XXXX XXXX XXXX"
                  inputMode="numeric"
                  required
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-semibold text-foreground/80">
                  Gross Annual Income (₹)
                </span>
                <input
                  type="number"
                  min={0}
                  className="mt-1 w-full px-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  placeholder="e.g. 250000"
                  required
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-semibold text-foreground/80">Category</span>
                <select
                  className="mt-1 w-full px-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
            </div>

            <label
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
              className={`block cursor-pointer rounded-lg border-2 border-dashed p-5 text-center transition ${
                dragOver
                  ? "border-primary bg-primary/5"
                  : "border-border bg-muted/30 hover:bg-muted/50"
              }`}
            >
              <UploadCloud className="w-6 h-6 mx-auto text-muted-foreground" />
              <div className="mt-2 text-sm font-semibold text-foreground">
                {file ? file.name : "Drag & drop a document, or click to browse"}
              </div>
              <div className="text-[11px] text-muted-foreground mt-0.5">
                PDF / JPG / PNG · up to 4 MB
              </div>
              <input
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleFiles(e.target.files)}
              />
            </label>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-95 transition shadow-sm"
              >
                <Send className="w-4 h-4" /> Submit Application
              </button>
              <a
                href="https://www.myscheme.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[color:var(--gov-teal)] text-white text-sm font-semibold hover:opacity-95 transition"
              >
                <ExternalLink className="w-4 h-4" /> Open Official Website
              </a>
            </div>
          </form>
        )}
      </div>
    </article>
  );
}
