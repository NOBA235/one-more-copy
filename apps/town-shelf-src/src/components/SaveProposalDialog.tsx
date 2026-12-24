import React, { useEffect, useRef, useState } from "react";
import type { SavedProposal, TownUiSnapshot } from "../town-page.d.js";

interface SaveProposalDialogProps {
  open: boolean;
  onClose: () => void;
  snapshot: TownUiSnapshot;
  onCheckDraft: (args: {
    donorLabel: string;
    candidateCode: string;
    note: string;
    expectedVersion: number;
  }) => { ok: true; normalized: Omit<SavedProposal, "proposalId" | "status" | "createdAt"> } | { ok: false; reason: string };
  onSaveDraft: (args: {
    donorLabel: string;
    candidateCode: string;
    note: string;
    expectedVersion: number;
  }) => { ok: true; proposal: SavedProposal } | { ok: false; reason: string };
}

export function SaveProposalDialog({
  open,
  onClose,
  snapshot,
  onCheckDraft,
  onSaveDraft,
}: SaveProposalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const defaultCode =
    snapshot.selectedEval?.candidate.resourceCode &&
    ["OS3", "NET4", "CPP5", "DB2"].includes(snapshot.selectedEval.candidate.resourceCode)
      ? snapshot.selectedEval.candidate.resourceCode
      : "OS3";

  const [donorLabel, setDonorLabel] = useState("Alumni Donor");
  const [candidateCode, setCandidateCode] = useState(defaultCode);
  const [note, setNote] = useState("");
  const [step, setStep] = useState<"edit" | "review">("edit");
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<Omit<SavedProposal, "proposalId" | "status" | "createdAt"> | null>(null);

  useEffect(() => {
    setCandidateCode(defaultCode);
  }, [defaultCode, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setStep("edit");
      setError("");
      setPreview(null);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onCheckDraft({
      donorLabel,
      candidateCode,
      note,
      expectedVersion: snapshot.version,
    });
    if (!res.ok) {
      setError(res.reason);
      return;
    }
    setError("");
    setPreview(res.normalized);
    setStep("review");
  };

  const handleConfirm = () => {
    const res = onSaveDraft({
      donorLabel,
      candidateCode,
      note,
      expectedVersion: snapshot.version,
    });
    if (!res.ok) {
      setError(res.reason);
      setStep("edit");
      return;
    }
    onClose();
  };

  const exactPayload = JSON.stringify(
    {
      action: "save_draft_plan",
      destination: "Town Shelf (local browser tab only — no external write)",
      arguments: {
        donorLabel: donorLabel.trim(),
        candidateCode,
        note: note.trim(),
        expectedVersion: snapshot.version,
      },
    },
    null,
    2,
  );

  return (
    <dialog
      ref={dialogRef}
      className="proposal-modal"
      aria-labelledby="save-proposal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <h1 id="save-proposal-title">
        {step === "edit" ? "Prepare a Local Handoff Proposal" : "Review & Confirm Local Draft"}
      </h1>

      {step === "edit" ? (
        <form onSubmit={handleReview} className="modal-form" noValidate>
          <p className="muted-note">
            Creates a printable handoff sheet stored only in this browser tab. No payment, real reservation, or student contact is sent.
          </p>
          <div className="field-row">
            <label htmlFor="proposal-donor-label">Donor label or initials</label>
            <input
              id="proposal-donor-label"
              type="text"
              maxLength={60}
              value={donorLabel}
              onChange={(e) => setDonorLabel(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div className="field-row">
            <label htmlFor="proposal-book-code">Textbook edition to sponsor</label>
            <select
              id="proposal-book-code"
              value={candidateCode}
              onChange={(e) => setCandidateCode(e.target.value)}
            >
              <option value="OS3">OS3 · Operating Systems, 3rd edition</option>
              <option value="NET4">NET4 · Computer Networks, 4th edition</option>
              <option value="CPP5">CPP5 · C++ Foundations, 5th edition</option>
              <option value="DB2">DB2 · Database Systems, 2nd edition</option>
            </select>
          </div>
          <div className="field-row">
            <label htmlFor="proposal-note">Optional exchange-desk note</label>
            <input
              id="proposal-note"
              type="text"
              maxLength={240}
              placeholder="e.g. Bringing copy to Kohima Commons Desk A at 10:00"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <div className="modal-actions">
            <button type="submit" className="btn-primary">
              Review exact proposal
            </button>
            <button type="button" className="btn-outline" onClick={onClose}>
              Keep editing
            </button>
          </div>
        </form>
      ) : (
        <div className="modal-review">
          <p>
            Confirm that you want to save this local draft proposal in your browser tab. No external site will be written to.
          </p>
          {preview && (
            <dl className="review-dl">
              <dt>Destination</dt>
              <dd>Town Shelf (local browser tab only)</dd>
              <dt>Donor label</dt>
              <dd>{preview.donorLabel}</dd>
              <dt>Sponsored copy</dt>
              <dd>
                {preview.bookTitle} (<code>{preview.candidateCode}</code>)
              </dd>
              <dt>Proposed chain</dt>
              <dd>
                {preview.recipientCount} possible recipients:{" "}
                {preview.steps.map((s) => `${s.recipientLabel} (${s.resourceCode})`).join(" → ")}
              </dd>
              <dt>Pickup desk</dt>
              <dd>{preview.pickupPoint}</dd>
              <dt>Status</dt>
              <dd>Pending physical confirmation</dd>
            </dl>
          )}
          <details className="tech-details">
            <summary>Technical details (exact local action arguments)</summary>
            <pre>{exactPayload}</pre>
          </details>
          <div className="modal-actions">
            <button type="button" className="btn-primary" onClick={handleConfirm}>
              Save draft proposal
            </button>
            <button type="button" className="btn-outline" autoFocus onClick={() => setStep("edit")}>
              Back to edit
            </button>
            <button type="button" className="btn-ghost" onClick={onClose}>
              Cancel without saving
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function PrintableHandoffSheet({ proposal }: { proposal: SavedProposal }) {
  return (
    <section className="handoff-sheet" aria-labelledby="sheet-heading">
      <div className="section-head">
        <div>
          <p className="eyebrow">Printable Exchange-Day Handoff Sheet · Demo Records</p>
          <h2 id="sheet-heading">
            Proposal {proposal.proposalId} · {proposal.bookTitle} ({proposal.candidateCode})
          </h2>
        </div>
        <button type="button" className="btn-primary no-print" onClick={() => window.print()}>
          Print handoff sheet
        </button>
      </div>

      <p className="sheet-meta">
        <strong>Donor:</strong> {proposal.donorLabel} · <strong>Pickup desk:</strong> {proposal.pickupPoint} ·{" "}
        <strong>Mode:</strong> {proposal.mode === "example" ? "Example snapshot" : "Live campus network"} ·{" "}
        <strong>Status:</strong>{" "}
        <span className="pending-stamp">PENDING PHYSICAL CONFIRMATION</span>
      </p>
      <p className="muted-note">
        Every physical handoff below must be confirmed in person by real participants. No personal contact details are stored or printed.
      </p>

      <div className="table-wrap">
        <table>
          <caption>One row per physical textbook copy in proposal {proposal.proposalId}</caption>
          <thead>
            <tr>
              <th scope="col">Step</th>
              <th scope="col">Physical Copy ID</th>
              <th scope="col">Edition</th>
              <th scope="col">Origin of Copy</th>
              <th scope="col">Proposed Recipient</th>
              <th scope="col">Board &amp; Revision</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {proposal.steps.map((s) => (
              <tr key={s.copyId}>
                <td>#{s.stepNumber}</td>
                <td>
                  <code>{s.copyId}</code>
                </td>
                <td>
                  <strong>{s.resourceCode}</strong>
                </td>
                <td>
                  {s.copyOrigin === "donor"
                    ? `Donor (${proposal.donorLabel})`
                    : `${s.copySourceParticipantLabel} (${s.copySourceBoardName})`}
                </td>
                <td>
                  {s.recipientLabel} (<code>{s.recipientRequestId}</code>)
                </td>
                <td>
                  {s.recipientBoardName} · <code>{s.recipientSourceRevision}</code>
                </td>
                <td>
                  <span className="pending-stamp">PENDING</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
