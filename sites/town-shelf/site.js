// Mounts the official Open Agentic Web browser runtime on Town Shelf (One More Copy)
// and connects verified tool executions, trace events, and consent decisions into the
// caller-side EvidenceStore without modifying runtime/.
import { App } from "./js/town-page.js";

export class AssistantMount {
  static GREETING =
    "I can compare single-copy textbook donations across Town Shelf and approved peer campus book banks (Hill Book Bank and River Exchange), check exact edition compatibility like OS2 vs OS3, and prepare a printable draft handoff proposal.";

  static DIALOGS = {
    save_draft_plan: {
      title: "Save this proposed handoff plan?",
      sentence:
        "This saves a local draft proposal in your browser tab for printing. No funds are collected, no students are contacted, and no physical copies are reserved.",
      confirm: "Save draft proposal",
      decline: "Keep editing",
    },
  };

  static async start() {
    const status = document.querySelector("#assistant-status");
    const siteBase = new URL("./", import.meta.url).href;
    try {
      const { boot } = await import("./runtime/index.js");
      const booted = await boot("#agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
      });

      AssistantMount.engine = booted.engine;
      AssistantMount.trace = booted.trace;

      // Observe every ActionRegistry execution (both local and remote partner bridge reads)
      // so caller-side EvidenceStore ingests ONLY verified tool results from true origins.
      const originalExecute = booted.engine.actions.execute.bind(booted.engine.actions);
      booted.engine.actions.execute = async (plan, confirm, invocationId) => {
        const receipts = await originalExecute(plan, confirm, invocationId);
        if (Array.isArray(receipts)) {
          let changed = false;
          for (let i = 0; i < receipts.length; i += 1) {
            const stepEntry = plan[i]?.entry;
            if (App.page.evidence.ingestActionExecution(stepEntry, receipts[i])) {
              changed = true;
            }
          }
          if (changed) {
            App.page.notify();
          }
        }
        return receipts;
      };

      // Subscribe to structured trace spans for "How we know" provenance (network URLs, errors).
      booted.trace.addEventListener("event", (event) => {
        const ev = event.detail;
        if (!ev) return;
        if (ev.kind === "remote_fetch" && ev.phase === "end") {
          App.page.evidence.recordNetworkFetch({
            peerOrigin: ev.peerOrigin || ev.url || "",
            network: ev.network || "",
            fetchedUrls: ev.fetchedUrls || null,
            status: ev.status === "error" ? "error" : "ok",
            error: ev.error || null,
          });
          App.page.notify();
        }
      });

      AssistantMount.defaultReview = booted.engine.onActionConfirm;
      booted.engine.onActionConfirm = AssistantMount.review;
      AssistantMount.defaultConsent = booted.engine.onConsent;
      booted.engine.onConsent = AssistantMount.consent;

      App.page.attachEngine(booted.engine);

      const needsKey = AssistantMount.needsKey(booted.engine);
      if (status) {
        status.textContent = needsKey
          ? "Runtime connected. Use Connect campus boards or Explore the example with no key, or add an AI provider key below for natural-language agent chat."
          : "Assistant connected to Town Shelf and ready for live multi-campus planning.";
      }
      if (!needsKey) {
        AssistantMount.greet();
      }

      // Expose helper so example-question chips in the React exhibition drive the real runtime chat.
      window.__omcAskAgent = (question) => {
        const input = document.querySelector("#ns-input");
        const send = document.querySelector("#ns-send");
        if (!input) return false;
        input.value = question;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.focus();
        const section = document.querySelector("#assistant");
        section?.scrollIntoView?.({ behavior: "auto", block: "start" });
        if (send && !AssistantMount.needsKey(booted.engine)) {
          send.click();
        }
        return true;
      };

      return booted.engine;
    } catch (error) {
      if (status) {
        status.textContent = "The assistant could not load. You can still use the planner directly.";
      }
      console.error("Town Shelf assistant startup failed", error);
      return null;
    }
  }

  static needsKey(engine) {
    return !engine.mockLLM && !engine.publisherFundedLLM && (!engine.byokKey || engine.byokKey === "demo");
  }

  static greet() {
    const first = document.querySelector("#ns-msgs .ns-msg.bot");
    if (first) {
      first.textContent = AssistantMount.GREETING;
    }
  }

  static async review(items) {
    let confirmed = false;
    const pageOrigin = new URL(document.URL).origin;
    if (items.length > 1) {
      for (const item of items) {
        if (item.origin === pageOrigin && Object.hasOwn(AssistantMount.DIALOGS, item.action)) {
          throw new Error(
            `Nothing ran. "${AssistantMount.DIALOGS[item.action].confirm}" needs its own confirmation, so ask the assistant to do that on its own.`,
          );
        }
      }
    }
    const own = items.length === 1 && items[0].origin === pageOrigin;
    if (own && Object.hasOwn(AssistantMount.DIALOGS, items[0].action)) {
      const content = AssistantMount.dialogContent(items[0]);
      if (content.refusal) {
        throw new Error(content.refusal);
      }
      confirmed = await new Promise(AssistantMount.openDialog.bind(null, content));
    } else {
      confirmed = await AssistantMount.defaultReview(items);
    }
    AssistantMount.keepFocusInChat();
    return confirmed;
  }

  static async consent(info) {
    const answer = AssistantMount.defaultConsent(info);
    AssistantMount.focusConsentCard();
    const decision = await answer;
    App.page.evidence.recordConsent({
      peerOrigin: info?.peerOrigin || "",
      peerLabel: info?.peerLabel || "",
      decision,
      via: "runtime-consent-card",
      requestPreview: info?.requestText || "",
    });
    if (decision === "decline") {
      const matched = App.page.evidence.findBoardByOriginOrId(null, info?.peerOrigin);
      if (matched && !App.page.sessions.live.excludedBoardIds.includes(matched.boardId)) {
        App.page.sessions.live.excludedBoardIds.push(matched.boardId);
      }
    }
    App.page.notify();
    AssistantMount.keepFocusInChat();
    return decision;
  }

  static focusConsentCard() {
    const cards = document.querySelectorAll("#ns-msgs .ns-consent");
    const card = cards[cards.length - 1];
    const title = card ? card.querySelector(".ns-consent-title") : null;
    if (!title) return;
    card.setAttribute("role", "group");
    card.setAttribute("aria-label", title.textContent);
    const active = document.activeElement;
    if (active && active !== document.body && !active.closest("#agent-app")) return;
    title.tabIndex = -1;
    title.focus();
  }

  static dialogContent(item) {
    let details = {};
    try {
      details = AssistantMount.reviewDetails(item.action, item.arguments) || {};
    } catch (error) {
      console.error("Could not build review details", error);
    }
    return {
      ...AssistantMount.DIALOGS[item.action],
      details,
      refusal: details.refusal,
      exact: `${item.action} on ${item.origin} (${item.effect})\n${JSON.stringify(item.arguments, null, 2)}`,
    };
  }

  static reviewDetails(action, args) {
    if (action === "save_draft_plan") {
      const check = App.page.checkDraftPlan(args);
      if (!check.ok) {
        return { refusal: check.reason };
      }
      const chainText = check.normalized.steps
        .map((s) => `${s.stepNumber}. ${s.recipientLabel} (${s.resourceCode}, ${s.recipientBoardName})`)
        .join(" → ");
      return {
        "Destination": "Town Shelf (local browser tab draft only)",
        "Donor label": check.normalized.donorLabel,
        "Donated textbook": `${check.normalized.bookTitle} [${check.normalized.candidateCode}]`,
        "Proposed recipients": `${check.normalized.recipientCount} (${chainText})`,
        "Pickup desk": check.normalized.pickupPoint,
        "Note": check.normalized.note,
        "Status": "Demo records · Pending physical confirmation",
      };
    }
    return {};
  }

  static openDialog(content, resolve) {
    const dialog = document.createElement("dialog");
    dialog.className = "assistant-review";
    dialog.setAttribute("aria-labelledby", "assistant-review-title");
    const heading = document.createElement("h2");
    heading.id = "assistant-review-title";
    heading.textContent = content.title;
    heading.tabIndex = -1;
    heading.autofocus = true;
    const sentence = document.createElement("p");
    sentence.textContent = content.sentence;
    dialog.append(heading, sentence);
    const exact = document.createElement("details");
    const exactLabel = document.createElement("summary");
    exactLabel.textContent = "Technical details";
    const exactText = document.createElement("pre");
    exactText.textContent = content.exact;
    exact.append(exactLabel, exactText);
    const entries = Object.entries(content.details);
    if (entries.length) {
      const list = document.createElement("dl");
      for (const [label, value] of entries) {
        const term = document.createElement("dt");
        term.textContent = label;
        const description = document.createElement("dd");
        description.textContent = String(value);
        list.append(term, description);
      }
      dialog.append(list);
    } else {
      exact.open = true;
    }
    const confirmButton = document.createElement("button");
    confirmButton.textContent = content.confirm;
    confirmButton.addEventListener("click", dialog.close.bind(dialog, "confirm"));
    const declineButton = document.createElement("button");
    declineButton.className = "assistant-decline";
    declineButton.textContent = content.decline;
    declineButton.addEventListener("click", dialog.close.bind(dialog, "decline"));
    dialog.addEventListener("close", AssistantMount.finishDialog.bind(null, dialog, resolve));
    dialog.append(exact, confirmButton, declineButton);
    document.body.append(dialog);
    dialog.showModal();
  }

  static finishDialog(dialog, resolve) {
    dialog.remove();
    resolve(dialog.returnValue === "confirm");
  }

  static keepFocusInChat() {
    if (document.activeElement === document.body || document.activeElement === null) {
      document.querySelector("#ns-input")?.focus();
    }
  }
}

if (typeof window !== "undefined") {
  await AssistantMount.start();
}
