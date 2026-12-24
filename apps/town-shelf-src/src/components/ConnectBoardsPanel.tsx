import React, { useState } from "react";
import type { BoardInfo } from "../town-page.d.js";

interface ConnectBoardsPanelProps {
  mode: "live" | "example";
  boards: BoardInfo[];
  onApproveBoard: (boardId: string) => Promise<void>;
  onDeclineBoard: (boardId: string) => void;
  onToggleExcludeBoard: (boardId: string) => void;
  onRefreshApproved: () => Promise<void>;
  onResetLive: () => void;
  onSwitchToLive: () => Promise<void>;
}

export function ConnectBoardsPanel({
  mode,
  boards,
  onApproveBoard,
  onDeclineBoard,
  onToggleExcludeBoard,
  onRefreshApproved,
  onResetLive,
  onSwitchToLive,
}: ConnectBoardsPanelProps) {
  const [busyBoard, setBusyBoard] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const handleApprove = async (boardId: string) => {
    setBusyBoard(boardId);
    try {
      await onApproveBoard(boardId);
    } finally {
      setBusyBoard(null);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await onRefreshApproved();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <section id="connect-boards" className="boards-section" aria-labelledby="boards-heading">
      <div className="section-head">
        <div>
          <p className="eyebrow">
            {mode === "live"
              ? "Live Three-Origin Campus Federation · Consent Before Contact"
              : "Example Snapshot Active · Local Board Toggle"}
          </p>
          <h2 id="boards-heading">Connect Campus Boards</h2>
        </div>
        <div className="boards-head-actions">
          {mode === "example" ? (
            <button type="button" className="btn-secondary" onClick={() => void onSwitchToLive()}>
              Switch to Live 3-Origin Mode
            </button>
          ) : (
            <>
              <button
                type="button"
                className="btn-secondary"
                disabled={refreshing}
                onClick={() => void handleRefresh()}
              >
                {refreshing ? "Refreshing…" : "Refresh approved boards"}
              </button>
              <button type="button" className="btn-ghost" onClick={onResetLive}>
                Start fresh live run
              </button>
            </>
          )}
        </div>
      </div>

      <p className="section-desc">
        {mode === "live"
          ? "Each campus board lives on its own origin with its own stock format. No manifest or bridge file is fetched from a peer origin until you explicitly approve contact below (or on the agent consent card). Declining prevents any request and never reuses data."
          : "You are inspecting the labeled local example snapshot. Toggle Hill Book Bank off to watch NET4 overtake OS3, or switch to Live 3-Origin Mode to fetch real peer origins with per-site consent."}
      </p>

      <div className="boards-grid">
        {boards.map((board) => {
          const isLocal = board.boardId === "town-shelf";
          const isConnected =
            board.status === "local_connected" ||
            board.status === "approved_connected" ||
            board.status === "snapshot";
          const isExcluded = Boolean(board.excluded);

          return (
            <article
              key={board.boardId}
              className={`board-card ${isExcluded ? "board-card--excluded" : ""} ${
                board.status === "declined" ? "board-card--declined" : ""
              }`}
            >
              <div className="board-card__top">
                <div>
                  <h3>{board.boardName}</h3>
                  <p className="board-origin">
                    <code>{board.networkUrl}</code>
                  </p>
                </div>
                <span
                  className={`status-badge status-badge--${
                    isExcluded
                      ? "excluded"
                      : board.status === "declined"
                        ? "declined"
                        : board.status === "unreachable"
                          ? "unreachable"
                          : isConnected
                            ? "connected"
                            : "pending"
                  }`}
                >
                  {isExcluded
                    ? "Excluded"
                    : board.status === "local_connected"
                      ? "Local origin"
                      : board.status === "approved_connected"
                        ? "Approved & live"
                        : board.status === "snapshot"
                          ? "Example snapshot"
                          : board.status === "declined"
                            ? "Declined · 0 requests"
                            : board.status === "unreachable"
                              ? "Unavailable"
                              : "Awaiting consent"}
                </span>
              </div>

              <dl className="board-meta">
                <dt>Stock format</dt>
                <dd>{board.stockFormatLabel || board.stockFormat || "Campus board"}</dd>
                <dt>Revision</dt>
                <dd>
                  <code>{board.sourceRevision || "Not fetched"}</code>
                </dd>
                <dt>Verified rows</dt>
                <dd>{isConnected ? `${board.recordCount} record(s)` : "0 (no contact)"}</dd>
              </dl>

              {board.purpose && !isLocal && mode === "live" && board.status === "not_contacted" && (
                <p className="board-purpose">
                  <strong>Purpose:</strong> {board.purpose}
                </p>
              )}

              {board.error && (
                <p className="board-error" role="status">
                  {board.error}
                </p>
              )}

              <div className="board-card__actions">
                {!isLocal && mode === "live" && (
                  <>
                    <button
                      type="button"
                      className="btn-primary btn-small"
                      disabled={busyBoard === board.boardId}
                      onClick={() => void handleApprove(board.boardId)}
                    >
                      {busyBoard === board.boardId
                        ? "Contacting…"
                        : board.status === "approved_connected"
                          ? "Re-read live bridge"
                          : `Approve ${board.boardName}`}
                    </button>
                    {board.status !== "declined" && (
                      <button
                        type="button"
                        className="btn-outline btn-small"
                        onClick={() => onDeclineBoard(board.boardId)}
                      >
                        Decline contact
                      </button>
                    )}
                  </>
                )}

                {isConnected && !isLocal && (
                  <button
                    type="button"
                    className={`btn-chip ${isExcluded ? "btn-chip--active" : ""}`}
                    aria-pressed={isExcluded}
                    onClick={() => onToggleExcludeBoard(board.boardId)}
                  >
                    {isExcluded ? `Re-include ${board.boardName}` : `Exclude ${board.boardName}`}
                  </button>
                )}

                {board.pageUrl && (
                  <a className="board-link" href={board.pageUrl} target="_blank" rel="noopener">
                    Visit board ↗
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
