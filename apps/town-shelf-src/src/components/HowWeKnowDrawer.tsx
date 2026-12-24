import React, { useEffect, useRef } from "react";
import type { TownUiSnapshot } from "../town-page.d.js";

interface HowWeKnowDrawerProps {
  open: boolean;
  onClose: () => void;
  snapshot: TownUiSnapshot;
}

export function HowWeKnowDrawer({ open, onClose, snapshot }: HowWeKnowDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const unavailableBoards = snapshot.boards.filter(
    (b) => b.excluded || b.status === "declined" || b.status === "unreachable" || b.status === "not_contacted",
  );

  return (
    <dialog
      ref={dialogRef}
      className="evidence-drawer"
      aria-labelledby="how-we-know-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="evidence-drawer__sheet">
        <header className="evidence-drawer__header">
          <div>
            <p className="eyebrow">Provenance &amp; Verified Tool Events</p>
            <h1 id="how-we-know-title">How we know</h1>
          </div>
          <button
            type="button"
            className="btn-outline btn-small"
            autoFocus
            onClick={onClose}
          >
            Close drawer
          </button>
        </header>

        <div className="evidence-drawer__body">
          <section className="drawer-block">
            <h2>Active Session &amp; Inference Disclosure</h2>
            <p>
              <strong>Mode:</strong>{" "}
              {snapshot.mode === "example"
                ? "Example mode (local snapshot — no live peer traffic)"
                : "Live three-origin campus network"}
            </p>
            <p className="muted-note">{snapshot.providerDisclosure}</p>
            <p className="muted-note">
              Verified tool results and solver arithmetic are kept strictly separate from free-form model prose. Hidden model reasoning and API keys are never displayed or sent to peers.
            </p>
          </section>

          <section className="drawer-block">
            <h2>Campus Network URLs &amp; Source Revisions</h2>
            <ul className="provenance-list">
              {snapshot.boards.map((b) => (
                <li key={b.boardId}>
                  <strong>{b.boardName}</strong> ({b.status}
                  {b.excluded ? " · excluded" : ""})<br />
                  <code>{b.networkUrl}</code> · rev <code>{b.sourceRevision || "none"}</code>
                  {b.fetchedUrls?.manifest && (
                    <div className="sub-meta">
                      Manifest: <code>{new URL(b.fetchedUrls.manifest).href}</code>
                      <br />
                      Network: <code>{b.fetchedUrls.hocon ? new URL(b.fetchedUrls.hocon).href : ""}</code>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>

          {unavailableBoards.length > 0 && (
            <section className="drawer-block">
              <h2>Unavailable, Declined, or Uncontacted Boards</h2>
              <ul className="provenance-list">
                {unavailableBoards.map((b) => (
                  <li key={b.boardId}>
                    <strong>{b.boardName}</strong> — {b.excluded ? "Excluded in scenario" : b.status}
                    {b.error ? `: ${b.error}` : ". Not silently replaced with demo data."}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="drawer-block">
            <h2>Approved &amp; Declined Contacts ({snapshot.evidence.consentLog.length})</h2>
            {snapshot.evidence.consentLog.length === 0 ? (
              <p className="muted-note">No third-party contact decisions recorded in this live run yet.</p>
            ) : (
              <ul className="provenance-list">
                {snapshot.evidence.consentLog.map((c) => (
                  <li key={c.id}>
                    <strong>{c.decision.toUpperCase()}</strong> · {c.peerLabel} (<code>{c.peerOrigin}</code>) via{" "}
                    {c.via}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="drawer-block">
            <h2>Matched &amp; Rejected Edition Rules</h2>
            <ul className="provenance-list">
              {(snapshot.mode === "example"
                ? snapshot.plan.evaluations.flatMap((e) => e.bestPath?.steps || [])
                : snapshot.evidence.records
              ).map((item, idx) => {
                if ("eligibilityEvidence" in item) {
                  return (
                    <li key={`step-${idx}`}>
                      <strong>{item.recipientBoardName}:</strong> {item.eligibilityEvidence.requestedRule}
                    </li>
                  );
                }
                return (
                  <li key={item.requestId}>
                    <strong>{item.boardName}:</strong> {item.requestedRule || item.requestedResourceCode}
                    {item.releaseRule ? ` | Release: ${item.releaseRule}` : ""}
                  </li>
                );
              })}
              {snapshot.evidence.editionChecks.map((ec) => (
                <li key={ec.id} className={ec.status !== "verified" ? "rule-rejected" : ""}>
                  <strong>[{ec.status.toUpperCase()}]</strong> Query &ldquo;{ec.query}&rdquo; on{" "}
                  <code>{ec.boardId}</code>: {ec.rule || ec.reason}
                </li>
              ))}
            </ul>
          </section>

          <section className="drawer-block">
            <h2>Verified Action Receipts ({snapshot.evidence.receipts.length})</h2>
            {snapshot.evidence.receipts.length === 0 ? (
              <p className="muted-note">No verified tool receipts recorded yet.</p>
            ) : (
              <ul className="provenance-list">
                {snapshot.evidence.receipts.map((r) => (
                  <li key={r.id}>
                    <code>{r.action}</code> on <code>{r.origin}</code> ({r.effect}) —{" "}
                    <strong>{r.status}</strong>
                    <div className="sub-meta">
                      Receipt ID: <code>{r.requestId}</code> · {r.summary}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </dialog>
  );
}
