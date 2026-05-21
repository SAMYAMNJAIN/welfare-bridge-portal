import { useMemo, useState } from "react";
import {
  ShieldAlert,
  FileText,
  FolderOpen,
  CalendarClock,
  User2,
  Tag,
  IndianRupee,
  FileImage,
} from "lucide-react";
import { useSubmissions, type Submission } from "@/lib/submissions-store";

type View = "logs" | "files";

export function AdminWorkspace() {
  const [view, setView] = useState<View>("logs");
  const { submissions } = useSubmissions();
  const withFiles = useMemo(() => submissions.filter((s) => s.fileDataUrl), [submissions]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = withFiles.find((s) => s.id === selectedId) || withFiles[0];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8 space-y-5">
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 flex items-center gap-2">
        <ShieldAlert className="w-4 h-4 text-amber-700" />
        <div className="text-xs text-amber-900">
          <span className="font-bold">Restricted Workspace.</span> Sensitive identifiers are masked
          for compliance with data-protection policy.
        </div>
      </div>

      <div className="grid grid-cols-2 max-w-md gap-1 p-1 bg-muted rounded-xl">
        {(
          [
            { id: "logs", label: "Form Entry Logs", icon: FileText, count: submissions.length },
            { id: "files", label: "Uploaded Files", icon: FolderOpen, count: withFiles.length },
          ] as { id: View; label: string; icon: typeof FileText; count: number }[]
        ).map((t) => {
          const active = view === t.id;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setView(t.id)}
              className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition ${
                active ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                  active ? "bg-primary/10 text-primary" : "bg-background text-muted-foreground"
                }`}
              >
                {t.count}
              </span>
            </button>
          );
        })}
      </div>

      {view === "logs" && <FormLogs submissions={submissions} />}
      {view === "files" && (
        <FilesExplorer
          list={withFiles}
          selected={selected}
          onSelect={(id) => setSelectedId(id)}
        />
      )}
    </div>
  );
}

function FormLogs({ submissions }: { submissions: Submission[] }) {
  if (submissions.length === 0) {
    return <EmptyState label="No applications submitted yet." />;
  }
  return (
    <div className="space-y-3">
      {submissions.map((s) => (
        <article
          key={s.id}
          className="bg-card rounded-xl border border-border shadow-[var(--shadow-card)] p-4 md:p-5"
        >
          <header className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[color:var(--gov-teal)]">
                <CalendarClock className="w-3 h-3" />
                {new Date(s.createdAt).toLocaleString()}
              </div>
              <h4 className="mt-1 text-sm font-bold text-foreground line-clamp-2">
                {s.schemeName}
              </h4>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full bg-[color:var(--gov-navy)]/10 text-[color:var(--gov-navy)] tracking-wider">
              {s.id}
            </span>
          </header>
          <dl className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-2 text-[12px]">
            <Field icon={User2} label="Applicant" value={s.fullName} />
            <Field icon={ShieldAlert} label="National ID" value="[Masked for Security]" mono />
            <Field icon={IndianRupee} label="Annual Income" value={`₹ ${Number(s.income).toLocaleString()}`} />
            <Field icon={Tag} label="Category" value={s.category} />
          </dl>
          {s.fileName && (
            <div className="mt-3 text-[11px] inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-muted text-muted-foreground">
              <FileImage className="w-3 h-3" />
              <span className="font-mono">{s.fileName}</span>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: typeof User2;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <dt className="text-[10px] uppercase font-semibold text-muted-foreground tracking-wider flex items-center gap-1">
        <Icon className="w-3 h-3" />
        {label}
      </dt>
      <dd
        className={`mt-0.5 text-foreground font-semibold ${mono ? "font-mono text-[11px]" : ""}`}
      >
        {value}
      </dd>
    </div>
  );
}

function FilesExplorer({
  list,
  selected,
  onSelect,
}: {
  list: Submission[];
  selected: Submission | undefined;
  onSelect: (id: string) => void;
}) {
  if (list.length === 0) {
    return <EmptyState label="No files have been uploaded yet." />;
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-4">
      <aside className="bg-card rounded-xl border border-border shadow-[var(--shadow-card)] p-2 max-h-[70vh] overflow-auto">
        <div className="px-2 py-1.5 text-[10px] font-bold uppercase text-muted-foreground tracking-wider">
          {list.length} files
        </div>
        <ul className="space-y-1">
          {list.map((s) => {
            const active = selected?.id === s.id;
            return (
              <li key={s.id}>
                <button
                  onClick={() => onSelect(s.id)}
                  className={`w-full text-left rounded-lg px-2.5 py-2 text-xs transition ${
                    active
                      ? "bg-[color:var(--gov-navy)]/10 text-[color:var(--gov-navy)]"
                      : "hover:bg-muted text-foreground"
                  }`}
                >
                  <div className="font-semibold truncate">{s.fileName}</div>
                  <div className="text-[10px] text-muted-foreground truncate">
                    {s.id} · {new Date(s.createdAt).toLocaleDateString()}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>
      <section className="bg-card rounded-xl border border-border shadow-[var(--shadow-card)] p-4">
        {selected ? (
          <>
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Live preview
                </div>
                <div className="text-sm font-bold text-foreground truncate">
                  {selected.fileName}
                </div>
                <div className="text-[11px] text-muted-foreground truncate">
                  Linked to {selected.schemeName}
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-1 rounded-md bg-muted text-muted-foreground">
                {selected.fileType || "unknown"}
              </span>
            </div>
            <div className="rounded-lg border border-border bg-muted/40 overflow-hidden flex items-center justify-center min-h-[300px]">
              {selected.fileType?.startsWith("image/") ? (
                <img
                  src={selected.fileDataUrl}
                  alt={selected.fileName}
                  className="max-h-[60vh] w-auto object-contain"
                />
              ) : selected.fileType === "application/pdf" ? (
                <iframe
                  src={selected.fileDataUrl}
                  className="w-full h-[60vh] bg-white"
                  title={selected.fileName}
                />
              ) : (
                <div className="text-xs text-muted-foreground p-6 text-center">
                  No inline preview available for this file type.
                </div>
              )}
            </div>
          </>
        ) : (
          <EmptyState label="Select a file from the list to preview." />
        )}
      </section>
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center">
      <FolderOpen className="w-7 h-7 mx-auto text-muted-foreground" />
      <p className="mt-3 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
