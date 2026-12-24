import React from "react";
import type { CandidateEvaluation, RelayPath } from "../../../../packages/relay-core/src/types.js";
import { BookCover } from "./BookCover.js";

interface HandoffChainProps {
  evaluation: CandidateEvaluation | null;
  selectedPath: RelayPath | null;
  droppedPledgeCopyIds: string[];
  onToggleDropPledge: (copyId: string) => void;
  onSelectPath: (candidateId: string, pathId: string) => void;
}

export function HandoffChain({
  evaluation,
  selectedPath,
  droppedPledgeCopyIds,
  onToggleDropPledge,
  onSelectPath,
}: HandoffChainProps) {
  if (!evaluation) {
    return null;
  }

  const allPaths = evaluation.bestPath
    ? [evaluation.bestPath, ...evaluation.alternativePaths]
    : [];

  return (
    <section
      className="handoff-section"
      aria-labelledby="handoff-heading"
      key={`${evaluation.candidate.candidateId}-${selectedPath?.pathId || "empty"}-${droppedPledgeCopyIds.join(",")}`}
    >
      <div className="section-head">
        <div>
          <p className="eyebrow">Proposed Handoff Sequence · Exact Solver Output</p>
          <h2 id="handoff-heading">
            If you donate one copy of {evaluation.candidate.label} ({evaluation.candidate.resourceCode})
          </h2>
        </div>
        <div className="handoff-summary-badges">
          <span className="pill pill--spruce">
            {selectedPath ? selectedPath.recipientCount : 0} possible recipient
            {(selectedPath?.recipientCount ?? 0) === 1 ? "" : "s"}
          </span>
          <span className="pill pill--neutral">
            {evaluation.directRequestCount} direct request{evaluation.directRequestCount === 1 ? "" : "s"}
          </span>
          {evaluation.truncated && (
            <span className="pill pill--vermilion">Best found so far · search capped</span>
          )}
        </div>
      </div>

      {allPaths.length > 1 && (
        <div className="path-picker" role="group" aria-label="Alternative valid paths">
          <span className="path-picker__label">Choose a path (policy defaults to longest):</span>
          <div className="path-picker__buttons">
            {allPaths.map((p, idx) => {
              const active = selectedPath?.pathId === p.pathId;
              const summary = p.steps.map((s) => s.recipientLabel).join(" → ");
              const bestLen = evaluation.bestPath?.recipientCount ?? 0;
              const prefix =
                idx === 0
                  ? `Longest (${p.recipientCount})`
                  : p.recipientCount < bestLen
                    ? `Shorter option (${p.recipientCount})`
                    : `Alternative (${p.recipientCount})`;
              return (
                <button
                  key={p.pathId}
                  type="button"
                  className={`btn-chip ${active ? "btn-chip--active" : ""}`}
                  aria-pressed={active}
                  onClick={() => onSelectPath(evaluation.candidate.candidateId, p.pathId)}
                >
                  {prefix}: {summary}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {!selectedPath || selectedPath.steps.length === 0 ? (
        <div className="blocked-card blocked-card--empty" role="status">
          <div className="blocked-card__book">
            <BookCover code={evaluation.candidate.resourceCode} size="step" />
          </div>
          <div>
            <h3>No eligible recipients for {evaluation.candidate.resourceCode}</h3>
            <p>{evaluation.blockedIfEmpty?.message || "No connected campus request matches this exact edition."}</p>
            <p className="muted-note">
              Exact edition matching is enforced by board-owned validators; compatibility is never inferred from a similar title.
            </p>
          </div>
        </div>
      ) : (
        <>
          <ol className="handoff-steps">
            {selectedPath.steps.map((step) => {
              const release = step.unlockedRelease;
              const isDropped = Boolean(release && droppedPledgeCopyIds.includes(release.copyId));
              return (
                <li key={step.recipientRequestId} className="handoff-step">
                  <div className="handoff-step__visual">
                    <span className="step-num">STEP 0{step.stepNumber}</span>
                    <BookCover code={step.resourceCode} size="step" />
                    <code className="copy-tag">{step.copyId}</code>
                  </div>

                  <div className="handoff-step__body">
                    <p className="step-origin">
                      {step.copyOrigin === "donor"
                        ? "Donor copy arrives at pickup desk"
                        : `Conditional pledge from ${step.copySourceParticipantLabel} (${step.copySourceBoardName})`}
                    </p>
                    <h3 className="step-headline">
                      <strong>{step.recipientLabel}</strong> receives <strong>{step.resourceCode}</strong>
                    </h3>
                    <p className="step-source">
                      Fact supplied by <strong>{step.recipientBoardName}</strong> ·{" "}
                      <code>{step.recipientRequestId}</code> · rev{" "}
                      <code>{step.recipientSourceRevision}</code> · Wait order #{step.waitOrder}
                    </p>
                    <p className="step-rule">
                      Matched rule: <span>{step.eligibilityEvidence.requestedRule}</span>
                    </p>

                    {step.competingRecipientsByWaitOrder.length > 0 && (
                      <p className="step-competing">
                        Other eligible requests by wait order:{" "}
                        {step.competingRecipientsByWaitOrder
                          .map((c) => `${c.participantLabel} (#${c.waitOrder}, ${c.boardName})`)
                          .join(" · ")}
                      </p>
                    )}

                    <div className="step-release">
                      {release ? (
                        <div className={`release-box ${isDropped ? "release-box--dropped" : ""}`}>
                          <div>
                            <span className="release-label">
                              {isDropped
                                ? "Scenario assumption: pledge falls through (source unchanged)"
                                : "Becomes available only after receipt:"}
                            </span>
                            <p className="release-detail">
                              <strong>{release.resourceCode}</strong> ({release.rawLabel}) · copy{" "}
                              <code>{release.copyId}</code>
                            </p>
                          </div>
                          <button
                            type="button"
                            className={`btn-whatif ${isDropped ? "btn-whatif--active" : ""}`}
                            aria-pressed={isDropped}
                            onClick={() => onToggleDropPledge(release.copyId)}
                          >
                            {isDropped
                              ? `Restore ${step.recipientLabel}'s pledge`
                              : "What if this pledge falls through?"}
                          </button>
                        </div>
                      ) : (
                        <p className="release-none">
                          No outgoing pledge — {step.recipientLabel} participates with nothing to give.
                        </p>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="blocked-card" role="status">
            <span className="blocked-card__code">{selectedPath.blockedContinuation.code}</span>
            <p className="blocked-card__msg">{selectedPath.blockedContinuation.message}</p>
          </div>
        </>
      )}
    </section>
  );
}
