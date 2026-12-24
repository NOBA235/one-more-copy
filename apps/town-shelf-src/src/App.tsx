import React, { useEffect, useState } from "react";
import { App } from "@town-shelf/page";
import type { TownUiSnapshot } from "./town-page.d.js";
import { BookCover } from "./components/BookCover.js";
import { ConnectBoardsPanel } from "./components/ConnectBoardsPanel.js";
import { HandoffChain } from "./components/HandoffChain.js";
import { HowWeKnowDrawer } from "./components/HowWeKnowDrawer.js";
import { PrintableHandoffSheet, SaveProposalDialog } from "./components/SaveProposalDialog.js";

const EXAMPLE_QUESTIONS = [
  "I can sponsor one textbook. Which title could help the most students?",
  "Why not C++ Foundations if more people want it?",
  "What if I bring Computer Networks 4th edition instead?",
  "I found the second edition of Operating Systems. Does that change your answer?",
];

export function PlannerApp() {
  const [snap, setSnap] = useState<TownUiSnapshot>(() => App.page.getUiSnapshot());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [saveOpen, setSaveOpen] = useState(false);

  useEffect(() => {
    setSnap(App.page.getUiSnapshot());
    return App.page.subscribe((next: TownUiSnapshot) => setSnap(next));
  }, []);

  const connectedCount = snap.boards.filter(
    (b) =>
      !b.excluded &&
      (b.status === "local_connected" || b.status === "approved_connected" || b.status === "snapshot"),
  ).length;

  const recommendedEval = snap.plan.evaluations.find(
    (e) => e.candidate.candidateId === snap.plan.recommendedCandidateId,
  );
  const isTie = snap.plan.tiedWinnerIds.length > 1;
  const latestProposal =
    snap.savedProposals.length > 0 ? snap.savedProposals[snap.savedProposals.length - 1] : null;

  const hillExcludedOrDeclined = snap.boards.some(
    (b) => b.boardId === "hill-book-bank" && (b.excluded || b.status === "declined"),
  );

  let verdictHeadline = "";
  let verdictDetail = "";

  if (snap.isTestingOs2 && recommendedEval) {
    verdictHeadline = `With Operating Systems 2nd edition (OS2), ${recommendedEval.candidate.label} (${recommendedEval.candidate.resourceCode}) wins with ${recommendedEval.maxRecipients} possible recipients.`;
    verdictDetail =
      "Town Shelf's exact-edition validator confirmed OS2 does not satisfy Azo's OS3 request (0 recipients).";
  } else if (hillExcludedOrDeclined && recommendedEval) {
    verdictHeadline = `Without Hill Book Bank, ${recommendedEval.candidate.label} (${recommendedEval.candidate.resourceCode}) becomes the strongest option (${recommendedEval.maxRecipients} possible recipients).`;
    verdictDetail =
      "OS3 now stops at Azo because Hill Book Bank's DB2 → NET4 link is unavailable or declined; declined data is never reused.";
  } else if (snap.session.droppedPledgeCopyIds.length > 0 && recommendedEval) {
    verdictHeadline = isTie
      ? `Without that pledge, ${snap.plan.tiedWinnerIds.length} options tie at ${recommendedEval.maxRecipients} possible recipients each.`
      : `Without that pledge, ${recommendedEval.candidate.resourceCode} reaches ${recommendedEval.maxRecipients} possible recipients.`;
    verdictDetail =
      "Scenario simulation only — the source campus board's published record was not edited or withdrawn.";
  } else if (connectedCount < 3) {
    verdictHeadline = `Partial view: ${connectedCount} of 3 campus boards connected (${snap.plan.activeBoardIds.join(", ")}).`;
    verdictDetail =
      "Approve Hill Book Bank & River Exchange below for real three-origin handoffs, or click Explore the example to inspect the full 4-student chain immediately with no key.";
  } else if (recommendedEval) {
    verdictHeadline = `${recommendedEval.candidate.label} (${recommendedEval.candidate.resourceCode}) has ${recommendedEval.directRequestCount} direct request, yet could reach ${recommendedEval.maxRecipients} students.`;
    verdictDetail =
      "The least requested title starts the longest chain: 1 donated copy plus 3 voluntary conditional pledges across three independent campus boards.";
  }

  return (
    <div className="exhibition-shell">
      {/* Live region for screen readers */}
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {snap.session.statusAnnouncement}
      </div>

      {/* Top exhibition masthead */}
      <header className="site-header">
        <div className="container masthead">
          <div className="masthead__left">
            <p id="demo-banner-text" className="stamp-kicker">
              {snap.demoBanner} · {snap.eventName} · {snap.pickupPoint}
            </p>
            <div className="brand-row">
              <span className="brand-wordmark">ONE MORE COPY</span>
              <span
                className={`mode-badge ${
                  snap.mode === "example" ? "mode-badge--example" : "mode-badge--live"
                }`}
              >
                {snap.mode === "example"
                  ? "Example mode · Local snapshot (no key)"
                  : `Live campus network · ${connectedCount}/3 boards`}
              </span>
            </div>
          </div>

          <div className="masthead__actions no-print">
            {snap.mode === "live" ? (
              <button
                type="button"
                className="btn-ochre"
                onClick={() => void App.page.setMode("example")}
              >
                Explore the example (no key)
              </button>
            ) : (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => void App.page.setMode("live")}
              >
                Return to Live network
              </button>
            )}
            <button
              type="button"
              className="btn-outline"
              aria-haspopup="dialog"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              How we know ({snap.evidence.receipts.length})
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="container" tabIndex={-1}>
        {/* Hero Exhibition Above the Fold */}
        <section className="hero-exhibition" aria-labelledby="hero-question">
          <div className="hero-copy">
            <h1 id="hero-question">Which book should I give?</h1>
            <p className="hero-promise">
              You can sponsor <strong>one textbook</strong> for campus exchange day. Direct request counts show popularity; possible recipients show who a single copy could reach when students voluntarily pass on a book they own after receiving what they need.
            </p>
          </div>

          <div className="hero-controls no-print" role="toolbar" aria-label="Planner actions">
            <a className="btn-primary" href="#connect-boards">
              Connect campus boards
            </a>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                const winner = snap.plan.recommendedCandidateId;
                if (winner) App.page.selectCandidate(winner);
                document.getElementById("handoff-heading")?.scrollIntoView({ behavior: "auto", block: "start" });
              }}
            >
              Compare my options
            </button>
            <button
              type="button"
              className={`btn-chip ${snap.isTestingOs2 ? "btn-chip--active" : ""}`}
              aria-pressed={snap.isTestingOs2}
              onClick={() => App.page.toggleSecondEditionTest(!snap.isTestingOs2)}
            >
              {snap.isTestingOs2 ? "Restore OS 3rd ed. (OS3)" : "Test OS 2nd ed. (OS2)"}
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={() => setSaveOpen(true)}
            >
              Save proposal
            </button>
          </div>

          {/* Three Physical-Looking Typographic Book Covers */}
          <div className="shelf-grid" role="list" aria-label="Donor textbook options">
            {snap.plan.evaluations.map((ev) => {
              const isSelected = snap.selectedEval?.candidate.candidateId === ev.candidate.candidateId;
              const isWinner = snap.plan.tiedWinnerIds.includes(ev.candidate.candidateId) && ev.maxRecipients > 0;
              return (
                <div key={ev.candidate.candidateId} role="listitem" className="shelf-item">
                  <button
                    type="button"
                    className={`book-card ${isSelected ? "book-card--selected" : ""} ${
                      isWinner ? "book-card--winner" : ""
                    }`}
                    aria-pressed={isSelected}
                    onClick={() => App.page.selectCandidate(ev.candidate.candidateId)}
                  >
                    <div className="book-card__stamp-row">
                      <code className="book-card__code">{ev.candidate.resourceCode}</code>
                      {isWinner && (
                        <span className="winner-stamp">
                          {isTie ? "Tied strongest" : "Longest chain"}
                        </span>
                      )}
                      {ev.maxRecipients === 0 && (
                        <span className="incompatible-stamp">0 eligible</span>
                      )}
                    </div>

                    <div className="book-card__cover">
                      <BookCover code={ev.candidate.resourceCode} size="hero" />
                    </div>

                    <div className="book-card__title">
                      <strong>{ev.candidate.label}</strong>
                      <span>{ev.candidate.subtitle}</span>
                    </div>

                    <div className="book-metrics">
                      <div className="metric">
                        <span className="metric__label">Direct requests</span>
                        <span className="metric__value metric__value--muted">{ev.directRequestCount}</span>
                      </div>
                      <div className="metric metric--impact">
                        <span className="metric__label">Possible recipients</span>
                        <span className="metric__value">{ev.maxRecipients}</span>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Clear Verdict Strip */}
          <div className="verdict-strip" role="status">
            <p className="verdict-strip__lead">{verdictHeadline}</p>
            <p className="verdict-strip__sub">{verdictDetail}</p>
          </div>
        </section>

        {/* Readable Handoff Sequence */}
        <HandoffChain
          evaluation={snap.selectedEval}
          selectedPath={snap.selectedPath}
          droppedPledgeCopyIds={snap.session.droppedPledgeCopyIds}
          onToggleDropPledge={(copyId) => App.page.toggleDropPledge(copyId)}
          onSelectPath={(candId, pathId) => App.page.selectPath(candId, pathId)}
        />

        {/* Printable Handoff Sheet (appears after local confirmation) */}
        {latestProposal && <PrintableHandoffSheet proposal={latestProposal} />}

        {/* Per-site Connect Campus Boards */}
        <ConnectBoardsPanel
          mode={snap.mode}
          boards={snap.boards}
          onApproveBoard={async (id) => {
            await App.page.approveAndFetchPeerBoard(id);
          }}
          onDeclineBoard={(id) => {
            App.page.declinePeerBoard(id);
          }}
          onToggleExcludeBoard={(id) => {
            App.page.toggleExcludeBoard(id);
          }}
          onRefreshApproved={async () => {
            await App.page.refreshApprovedBoards();
          }}
          onResetLive={() => {
            App.page.resetLiveSession();
          }}
          onSwitchToLive={async () => {
            await App.page.setMode("live");
          }}
        />

        {/* Discoverable Natural-Language Agent Prompt Chips */}
        <section className="ask-strip no-print" aria-labelledby="ask-strip-heading">
          <div>
            <p className="eyebrow">Natural-Language Agent Questions</p>
            <h2 id="ask-strip-heading">Ask the live multi-campus agents</h2>
            <p className="muted-note">
              Click any question below to send it to the Open Agentic Web browser assistant (requires an AI key in settings below or a configured inference relay).
            </p>
          </div>
          <div className="example-chips">
            {EXAMPLE_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                className="btn-chip"
                onClick={() => {
                  window.__omcAskAgent?.(q);
                }}
              >
                &ldquo;{q}&rdquo;
              </button>
            ))}
          </div>
        </section>
      </main>

      <HowWeKnowDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} snapshot={snap} />

      <SaveProposalDialog
        open={saveOpen}
        onClose={() => setSaveOpen(false)}
        snapshot={snap}
        onCheckDraft={(args) => App.page.checkDraftPlan(args)}
        onSaveDraft={(args) => App.page.saveDraftPlan(args)}
      />
    </div>
  );
}
