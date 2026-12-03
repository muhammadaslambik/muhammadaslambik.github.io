import type { ReactNode } from "react";

export function PageHead({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="adm-pagehead">
      <div>
        <h1>{title}</h1>
        {sub ? <p className="adm-sub">{sub}</p> : null}
      </div>
      {action ? <div className="adm-pagehead-action">{action}</div> : null}
    </div>
  );
}

export function Flash({ ok, error }: { ok?: string; error?: string }) {
  if (error) return <p className="adm-flash adm-flash-bad" role="alert">{error}</p>;
  if (ok) return <p className="adm-flash adm-flash-ok" role="status">{ok === "1" ? "Tersimpan." : ok}</p>;
  return null;
}

export function Pill({ tone, children }: { tone: "ok" | "wait" | "bad" | "muted"; children: ReactNode }) {
  return <span className={`adm-badge adm-badge-${tone}`}>{children}</span>;
}
