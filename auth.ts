import { useState } from "react";
import type { Transaction, TransactionFilter, TransactionStatus } from "../../lib/types";

const FILTERS: { id: TransactionFilter; label: string }[] = [
  { id: "all", label: "Alle" },
  { id: "purchases", label: "Käufe" },
  { id: "sales", label: "Verkäufe" },
  { id: "shipping", label: "Versandstatus" },
  { id: "issues", label: "Problemfälle" },
];

const STATUS_STEPS: { id: Exclude<TransactionStatus, "dispute">; label: string }[] = [
  { id: "protected", label: "Zahlung geschützt" },
  { id: "shipped", label: "Versendet" },
  { id: "delivered", label: "Zugestellt" },
  { id: "completed", label: "Abgeschlossen" },
];

function matchesFilter(transaction: Transaction, filter: TransactionFilter): boolean {
  switch (filter) {
    case "purchases":
      return transaction.role === "buyer";
    case "sales":
      return transaction.role === "seller";
    case "shipping":
      return transaction.status === "shipped";
    case "issues":
      return transaction.status === "dispute";
    default:
      return true;
  }
}

type TransactionCenterProps = {
  transactions: Transaction[];
  onMarkShipped: (id: number) => void;
  onConfirmReceived: (id: number) => void;
  onReportProblem: (id: number, note: string) => void;
};

export function TransactionCenter({
  transactions,
  onMarkShipped,
  onConfirmReceived,
  onReportProblem,
}: TransactionCenterProps) {
  const [filter, setFilter] = useState<TransactionFilter>("all");
  const [reportingId, setReportingId] = useState<number | null>(null);
  const [reportNote, setReportNote] = useState("");

  const visible = transactions.filter((t) => matchesFilter(t, filter));

  function startReport(id: number) {
    setReportingId(id);
    setReportNote("");
  }

  function submitReport(id: number) {
    const note = reportNote.trim();
    if (!note) return;
    onReportProblem(id, note);
    setReportingId(null);
    setReportNote("");
  }

  return (
    <div className="txn-center">
      <div className="txn-intro">
        <b>Transaktionszentrum</b>
        <small>Prototyp mit Beispieldaten · noch ohne echte Zahlungs- oder Versandanbindung</small>
      </div>

      <div className="txn-filters">
        {FILTERS.map((f) => {
          const count = transactions.filter((t) => matchesFilter(t, f.id)).length;
          return (
            <button
              key={f.id}
              className={filter === f.id ? "active" : ""}
              onClick={() => setFilter(f.id)}
            >
              {f.label} <span>{count}</span>
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <div className="txn-empty">
          <b>Keine Transaktionen in dieser Ansicht</b>
          <span>Sobald du kaufst, verkaufst oder ein Problem meldest, erscheint es hier.</span>
        </div>
      ) : (
        <div className="txn-list">
          {visible.map((t) => {
            const stepIndex = STATUS_STEPS.findIndex((s) => s.id === t.status);
            const canMarkShipped = t.role === "seller" && t.status === "protected";
            const canConfirmReceived = t.role === "buyer" && t.status === "delivered";
            const canReportProblem = t.role === "buyer" && (t.status === "protected" || t.status === "shipped" || t.status === "delivered");

            return (
              <article className="txn-card" key={t.id}>
                <div className="txn-card-head">
                  <span className={`txn-role ${t.role}`}>{t.role === "buyer" ? "KAUF" : "VERKAUF"}</span>
                  <div className="txn-item-thumb">{t.itemEmoji}</div>
                  <div className="txn-item-copy">
                    <h4>{t.itemTitle}</h4>
                    <small>
                      {t.role === "buyer" ? "Verkäufer/in" : "Käufer/in"}: {t.counterpart} · ⌖ {t.place} · {t.createdAt}
                    </small>
                  </div>
                  <strong className="txn-price">{t.price}</strong>
                </div>

                {t.status === "dispute" ? (
                  <div className="txn-dispute">
                    <b>Problemfall gemeldet</b>
                    <p>{t.problemNote}</p>
                    <small>Findovio Support prüft den Fall (Prototyp – noch kein echter Streitfallprozess).</small>
                  </div>
                ) : (
                  <div className="txn-tracking">
                    {STATUS_STEPS.map((step, index) => (
                      <div
                        key={step.id}
                        className={index <= stepIndex ? "done" : ""}
                      >
                        <i />
                        {step.label}
                      </div>
                    ))}
                    {t.trackingCode && <small className="txn-tracking-code">Sendungsnummer: {t.trackingCode}</small>}
                  </div>
                )}

                <div className="txn-actions">
                  {canMarkShipped && (
                    <button className="primary small" onClick={() => onMarkShipped(t.id)}>
                      Als versendet markieren
                    </button>
                  )}
                  {canConfirmReceived && (
                    <button className="primary small" onClick={() => onConfirmReceived(t.id)}>
                      Erhalt bestätigen
                    </button>
                  )}
                  {canReportProblem && reportingId !== t.id && (
                    <button className="ghost-small" onClick={() => startReport(t.id)}>
                      Problem melden
                    </button>
                  )}
                </div>

                {reportingId === t.id && (
                  <div className="txn-report-form">
                    <label>
                      Was ist das Problem?
                      <textarea
                        value={reportNote}
                        onChange={(e) => setReportNote(e.target.value)}
                        placeholder="Beschreibe kurz, was nicht stimmt …"
                        rows={3}
                      />
                    </label>
                    <div className="txn-report-actions">
                      <button className="back-button" onClick={() => setReportingId(null)}>Abbrechen</button>
                      <button className="primary small" onClick={() => submitReport(t.id)} disabled={!reportNote.trim()}>
                        Problem melden
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
