import assert from "node:assert/strict";
import test from "node:test";
import {
  normalizeBoardBatch,
  resolveApprovedRecordIds,
  solveRelayPlan,
} from "../dist/index.js";

const EVENT_ID = "EVT-2026-AUTUMN-KHM";
const PICKUP = "Kohima Commons · Desk A";

function canonicalCandidates() {
  return [
    { candidateId: "cand-os3", copyId: "copy-donor-os3", resourceCode: "OS3", label: "Operating Systems, 3rd ed." },
    { candidateId: "cand-net4", copyId: "copy-donor-net4", resourceCode: "NET4", label: "Computer Networks, 4th ed." },
    { candidateId: "cand-cpp5", copyId: "copy-donor-cpp5", resourceCode: "CPP5", label: "C++ Foundations, 5th ed." },
  ];
}

function canonicalRecords() {
  return [
    {
      boardId: "town-shelf",
      boardName: "Town Shelf",
      sourceOrigin: "http://127.0.0.1:8080",
      sourceRevision: "town-2026.10.14-r1",
      requestId: "req-town-azo",
      participantId: "student-azo",
      participantLabel: "Azo",
      requestedResourceCode: "OS3",
      requestedRawLabel: "OS3",
      requestedRule: "Town exact code: OS3",
      eventId: EVENT_ID,
      pickupPoint: PICKUP,
      eligible: true,
      pledgeState: "active_conditional",
      releaseCopyId: "copy-town-db2-azo",
      releaseResourceCode: "DB2",
      releaseRawLabel: "DB2",
      releaseRule: "Town exact code: DB2",
      waitOrder: 2,
    },
    {
      boardId: "town-shelf",
      boardName: "Town Shelf",
      sourceOrigin: "http://127.0.0.1:8080",
      sourceRevision: "town-2026.10.14-r1",
      requestId: "req-town-meren",
      participantId: "student-meren",
      participantLabel: "Meren",
      requestedResourceCode: "CPP5",
      requestedRawLabel: "CPP5",
      requestedRule: "Town exact code: CPP5",
      eventId: EVENT_ID,
      pickupPoint: PICKUP,
      eligible: true,
      pledgeState: "none",
      waitOrder: 1,
    },
    {
      boardId: "town-shelf",
      boardName: "Town Shelf",
      sourceOrigin: "http://127.0.0.1:8080",
      sourceRevision: "town-2026.10.14-r1",
      requestId: "req-town-senti",
      participantId: "student-senti",
      participantLabel: "Senti",
      requestedResourceCode: "NET4",
      requestedRawLabel: "NET4",
      requestedRule: "Town exact code: NET4",
      eventId: EVENT_ID,
      pickupPoint: PICKUP,
      eligible: true,
      pledgeState: "none",
      waitOrder: 5,
    },
    {
      boardId: "hill-book-bank",
      boardName: "Hill Book Bank",
      sourceOrigin: "http://localhost:8081",
      sourceRevision: "hill-2026.10.14-r1",
      requestId: "req-hill-livi",
      participantId: "student-livi",
      participantLabel: "Livi",
      requestedResourceCode: "DB2",
      requestedRawLabel: "CS-302 · DBMS II",
      requestedRule: "Hill syllabus table: DBMS II -> DB2",
      eventId: EVENT_ID,
      pickupPoint: PICKUP,
      eligible: true,
      pledgeState: "active_conditional",
      releaseCopyId: "copy-hill-net4-livi",
      releaseResourceCode: "NET4",
      releaseRawLabel: "CS-304 · NetLab IV",
      releaseRule: "Hill syllabus table: NetLab IV -> NET4",
      waitOrder: 3,
    },
    {
      boardId: "hill-book-bank",
      boardName: "Hill Book Bank",
      sourceOrigin: "http://localhost:8081",
      sourceRevision: "hill-2026.10.14-r1",
      requestId: "req-hill-ili",
      participantId: "student-ili",
      participantLabel: "Ili",
      requestedResourceCode: "CPP5",
      requestedRawLabel: "CS-105 · Intro C++ V",
      requestedRule: "Hill syllabus table: Intro C++ V -> CPP5",
      eventId: EVENT_ID,
      pickupPoint: PICKUP,
      eligible: true,
      pledgeState: "none",
      waitOrder: 4,
    },
    {
      boardId: "river-exchange",
      boardName: "River Exchange",
      sourceOrigin: "http://[::1]:8083",
      sourceRevision: "river-2026.10.14-r1",
      requestId: "req-river-tia",
      participantId: "student-tia",
      participantLabel: "Tia",
      requestedResourceCode: "NET4",
      requestedRawLabel: "Computer Networks · 4th edition",
      requestedRule: "River title + edition 4 -> NET4",
      eventId: EVENT_ID,
      pickupPoint: PICKUP,
      eligible: true,
      pledgeState: "active_conditional",
      releaseCopyId: "copy-river-cpp5-tia",
      releaseResourceCode: "CPP5",
      releaseRawLabel: "C++ Foundations · 5th edition",
      releaseRule: "River title + edition 5 -> CPP5",
      waitOrder: 6,
    },
    {
      boardId: "river-exchange",
      boardName: "River Exchange",
      sourceOrigin: "http://[::1]:8083",
      sourceRevision: "river-2026.10.14-r1",
      requestId: "req-river-aren",
      participantId: "student-aren",
      participantLabel: "Aren",
      requestedResourceCode: "CPP5",
      requestedRawLabel: "C++ Foundations · 5th edition",
      requestedRule: "River title + edition 5 -> CPP5",
      eventId: EVENT_ID,
      pickupPoint: PICKUP,
      eligible: true,
      pledgeState: "none",
      waitOrder: 7,
    },
  ];
}

function byCode(result, code) {
  return result.evaluations.find((e) => e.candidate.resourceCode === code);
}

test("1. Canonical fixture computes exact scores: OS3=4, NET4=2, CPP5=1", () => {
  const result = solveRelayPlan({
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    candidates: canonicalCandidates(),
    records: canonicalRecords(),
  });

  assert.equal(result.status, "exact");
  assert.equal(result.truncated, false);
  assert.equal(result.recommendedCandidateId, "cand-os3");
  assert.deepEqual(result.tiedWinnerIds, ["cand-os3"]);

  const os3 = byCode(result, "OS3");
  const net4 = byCode(result, "NET4");
  const cpp5 = byCode(result, "CPP5");

  assert.equal(os3.directRequestCount, 1);
  assert.equal(os3.maxRecipients, 4);
  assert.deepEqual(
    os3.bestPath.steps.map((s) => `${s.recipientLabel}:${s.resourceCode}:${s.recipientBoardId}`),
    [
      "Azo:OS3:town-shelf",
      "Livi:DB2:hill-book-bank",
      "Tia:NET4:river-exchange",
      "Meren:CPP5:town-shelf",
    ],
  );
  // Step 4 has competing terminal CPP5 recipients in wait order (Ili then Aren)
  assert.deepEqual(
    os3.bestPath.steps[3].competingRecipientsByWaitOrder.map((c) => c.participantLabel),
    ["Ili", "Aren"],
  );
  assert.equal(os3.bestPath.blockedContinuation.code, "NO_OUTGOING_PLEDGE");

  assert.equal(net4.directRequestCount, 2);
  assert.equal(net4.maxRecipients, 2);
  assert.deepEqual(
    net4.bestPath.steps.map((s) => `${s.recipientLabel}:${s.resourceCode}`),
    ["Tia:NET4", "Meren:CPP5"],
  );
  // Donor can also pick shorter path directly to Senti
  assert.ok(
    net4.alternativePaths.some(
      (p) => p.recipientCount === 1 && p.steps[0].recipientLabel === "Senti",
    ),
  );

  assert.equal(cpp5.directRequestCount, 3);
  assert.equal(cpp5.maxRecipients, 1);
  assert.equal(cpp5.bestPath.steps[0].recipientLabel, "Meren");
  assert.deepEqual(
    cpp5.bestPath.steps[0].competingRecipientsByWaitOrder.map((c) => c.participantLabel),
    ["Ili", "Aren"],
  );
});

test("2. Excluding Hill Book Bank changes winner to NET4 (2) while OS3 drops to 1", () => {
  const result = solveRelayPlan({
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    candidates: canonicalCandidates(),
    records: canonicalRecords(),
    excludedBoardIds: ["hill-book-bank"],
  });

  assert.equal(result.recommendedCandidateId, "cand-net4");
  assert.deepEqual(result.tiedWinnerIds, ["cand-net4"]);

  const os3 = byCode(result, "OS3");
  const net4 = byCode(result, "NET4");
  const cpp5 = byCode(result, "CPP5");

  assert.equal(os3.maxRecipients, 1);
  assert.equal(os3.bestPath.steps[0].recipientLabel, "Azo");
  assert.equal(os3.bestPath.blockedContinuation.code, "BOARD_EXCLUDED_OR_UNAVAILABLE");
  assert.deepEqual(os3.bestPath.blockedContinuation.affectedBoardIds, ["hill-book-bank"]);

  assert.equal(net4.maxRecipients, 2);
  assert.deepEqual(
    net4.bestPath.steps.map((s) => s.recipientLabel),
    ["Tia", "Meren"],
  );
  assert.equal(cpp5.maxRecipients, 1);
  assert.equal(cpp5.directRequestCount, 2); // Only Meren and Aren; Ili from Hill is excluded!
});

test("3. Incompatible edition OS2 matches 0 recipients; NET4 wins when OS2 replaces OS3", () => {
  const candidatesWithOs2 = [
    { candidateId: "cand-os2", copyId: "copy-donor-os2", resourceCode: "OS2", label: "Operating Systems, 2nd ed." },
    { candidateId: "cand-net4", copyId: "copy-donor-net4", resourceCode: "NET4", label: "Computer Networks, 4th ed." },
    { candidateId: "cand-cpp5", copyId: "copy-donor-cpp5", resourceCode: "CPP5", label: "C++ Foundations, 5th ed." },
  ];

  const result = solveRelayPlan({
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    candidates: candidatesWithOs2,
    records: canonicalRecords(),
  });

  assert.equal(result.recommendedCandidateId, "cand-net4");
  const os2 = byCode(result, "OS2");
  assert.equal(os2.maxRecipients, 0);
  assert.equal(os2.bestPath, null);
  assert.equal(os2.blockedIfEmpty.code, "NO_COMPATIBLE_RECIPIENT");
});

test("4. Stale data is skipped with warning and never scheduled", () => {
  const records = canonicalRecords();
  records.find((r) => r.requestId === "req-hill-livi").stale = true;

  const result = solveRelayPlan({
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    candidates: canonicalCandidates(),
    records,
  });

  assert.equal(result.recommendedCandidateId, "cand-net4");
  assert.equal(byCode(result, "OS3").maxRecipients, 1);
  assert.equal(byCode(result, "OS3").bestPath.blockedContinuation.code, "RECORD_STALE");
  assert.ok(result.validationIssues.some((i) => i.code === "STALE_RECORD_SKIPPED"));
});

test("5. 'What if this pledge falls through?' drops only Livi's pledge without altering source records", () => {
  const records = canonicalRecords();
  const snapshotBefore = JSON.stringify(records);

  const result = solveRelayPlan({
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    candidates: canonicalCandidates(),
    records,
    droppedPledgeCopyIds: ["copy-hill-net4-livi"],
  });

  // Source records remain completely untouched
  assert.equal(JSON.stringify(records), snapshotBefore);

  const os3 = byCode(result, "OS3");
  const net4 = byCode(result, "NET4");
  assert.equal(os3.maxRecipients, 2);
  assert.deepEqual(os3.bestPath.steps.map((s) => s.recipientLabel), ["Azo", "Livi"]);
  assert.equal(os3.bestPath.steps[1].unlockedRelease.status, "dropped_in_scenario");
  assert.equal(os3.bestPath.blockedContinuation.code, "PLEDGE_DROPPED_IN_SCENARIO");
  // Hill's Ili is still included (Hill board was NOT removed)
  assert.equal(byCode(result, "CPP5").directRequestCount, 3);
  assert.equal(net4.maxRecipients, 2);
  assert.deepEqual(result.tiedWinnerIds.sort(), ["cand-net4", "cand-os3"]);
});

test("6. No eligible recipients returns 0 recipients and honest blocked reason", () => {
  const result = solveRelayPlan({
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    candidates: [
      { candidateId: "cand-bio1", copyId: "copy-donor-bio1", resourceCode: "BIO1", label: "Molecular Biology, 1st ed." },
    ],
    records: canonicalRecords(),
  });

  assert.equal(result.recommendedCandidateId, null);
  assert.deepEqual(result.tiedWinnerIds, []);
  assert.equal(result.evaluations[0].maxRecipients, 0);
  assert.equal(result.evaluations[0].blockedIfEmpty.code, "NO_COMPATIBLE_RECIPIENT");
});

test("7. Duplicate physical copy IDs are rejected and never double-counted", () => {
  const records = canonicalRecords();
  records.push({
    boardId: "town-shelf",
    boardName: "Town Shelf",
    sourceOrigin: "http://127.0.0.1:8080",
    sourceRevision: "town-2026.10.14-r1",
    requestId: "req-dup-copy",
    participantId: "student-dup",
    participantLabel: "Duplicate Tester",
    requestedResourceCode: "OS3",
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    eligible: true,
    pledgeState: "active_conditional",
    releaseCopyId: "copy-town-db2-azo", // Duplicate physical copy ID!
    releaseResourceCode: "DB2",
    waitOrder: 1,
  });

  const result = solveRelayPlan({
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    candidates: canonicalCandidates(),
    records,
  });

  assert.ok(result.validationIssues.some((i) => i.code === "DUPLICATE_COPY_ID" && i.recordId === "req-dup-copy"));
  assert.equal(byCode(result, "OS3").bestPath.steps[0].recipientRequestId, "req-town-azo");
});

test("8. Ambiguous pledge records are flagged and never assumed releasable", () => {
  const records = canonicalRecords();
  const livi = records.find((r) => r.requestId === "req-hill-livi");
  livi.pledgeState = "ambiguous";

  const result = solveRelayPlan({
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    candidates: canonicalCandidates(),
    records,
  });

  assert.ok(result.validationIssues.some((i) => i.code === "AMBIGUOUS_PLEDGE"));
  assert.equal(byCode(result, "OS3").maxRecipients, 2);
  assert.equal(byCode(result, "OS3").bestPath.blockedContinuation.code, "PLEDGE_INACTIVE");
});

test("9. Deterministic ties break by wait order first, then stable requestId", () => {
  const result = solveRelayPlan({
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    candidates: [
      { candidateId: "cand-x", copyId: "copy-x", resourceCode: "X1", label: "Book X" },
    ],
    records: [
      {
        boardId: "b1", boardName: "B1", sourceOrigin: "https://b1.example", sourceRevision: "r1",
        requestId: "req-z", participantId: "p-z", participantLabel: "Zed",
        requestedResourceCode: "X1", eventId: EVENT_ID, pickupPoint: PICKUP,
        eligible: true, pledgeState: "none", waitOrder: 2,
      },
      {
        boardId: "b1", boardName: "B1", sourceOrigin: "https://b1.example", sourceRevision: "r1",
        requestId: "req-b", participantId: "p-b", participantLabel: "Bea",
        requestedResourceCode: "X1", eventId: EVENT_ID, pickupPoint: PICKUP,
        eligible: true, pledgeState: "none", waitOrder: 2,
      },
      {
        boardId: "b1", boardName: "B1", sourceOrigin: "https://b1.example", sourceRevision: "r1",
        requestId: "req-a", participantId: "p-a", participantLabel: "Ada",
        requestedResourceCode: "X1", eventId: EVENT_ID, pickupPoint: PICKUP,
        eligible: true, pledgeState: "none", waitOrder: 2,
      },
    ],
  });

  assert.equal(result.evaluations[0].bestPath.steps[0].recipientRequestId, "req-a");
  assert.deepEqual(
    result.evaluations[0].bestPath.steps[0].competingRecipientsByWaitOrder.map((c) => c.requestId),
    ["req-b", "req-z"],
  );
});

test("10. Disconnected cycles are never counted and reachable cycles stop without reusing participants", () => {
  const result = solveRelayPlan({
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    candidates: [
      { candidateId: "cand-a", copyId: "copy-donor-a", resourceCode: "A", label: "Book A" },
    ],
    records: [
      // Reachable cycle: P1 needs A -> releases B; P2 needs B -> releases A (cannot loop back to P1!)
      {
        boardId: "b1", boardName: "B1", sourceOrigin: "https://b1.example", sourceRevision: "r1",
        requestId: "req-1", participantId: "p1", participantLabel: "P1",
        requestedResourceCode: "A", eventId: EVENT_ID, pickupPoint: PICKUP,
        eligible: true, pledgeState: "active_conditional", releaseCopyId: "c-b", releaseResourceCode: "B", waitOrder: 1,
      },
      {
        boardId: "b1", boardName: "B1", sourceOrigin: "https://b1.example", sourceRevision: "r1",
        requestId: "req-2", participantId: "p2", participantLabel: "P2",
        requestedResourceCode: "B", eventId: EVENT_ID, pickupPoint: PICKUP,
        eligible: true, pledgeState: "active_conditional", releaseCopyId: "c-a2", releaseResourceCode: "A", waitOrder: 2,
      },
      // Disconnected cycle: P3 needs C -> releases D; P4 needs D -> releases C (must NOT be counted!)
      {
        boardId: "b2", boardName: "B2", sourceOrigin: "https://b2.example", sourceRevision: "r1",
        requestId: "req-3", participantId: "p3", participantLabel: "P3",
        requestedResourceCode: "C", eventId: EVENT_ID, pickupPoint: PICKUP,
        eligible: true, pledgeState: "active_conditional", releaseCopyId: "c-d", releaseResourceCode: "D", waitOrder: 3,
      },
      {
        boardId: "b2", boardName: "B2", sourceOrigin: "https://b2.example", sourceRevision: "r1",
        requestId: "req-4", participantId: "p4", participantLabel: "P4",
        requestedResourceCode: "D", eventId: EVENT_ID, pickupPoint: PICKUP,
        eligible: true, pledgeState: "active_conditional", releaseCopyId: "c-c", releaseResourceCode: "C", waitOrder: 4,
      },
    ],
  });

  const ev = result.evaluations[0];
  assert.equal(ev.maxRecipients, 2);
  assert.deepEqual(ev.bestPath.steps.map((s) => s.recipientParticipantId), ["p1", "p2"]);
  assert.equal(ev.bestPath.blockedContinuation.code, "COPY_OR_PARTICIPANT_ALREADY_USED");
});

test("11. Greedy-choice trap: exact search finds deeper chain even when earlier waitOrder branches dead-end", () => {
  const result = solveRelayPlan({
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    candidates: [
      { candidateId: "cand-k1", copyId: "copy-k1", resourceCode: "K1", label: "Book K1" },
    ],
    records: [
      // Earlier waiter (wait 1) leads to a dead-end of length 2
      {
        boardId: "b1", boardName: "B1", sourceOrigin: "https://b1.example", sourceRevision: "r1",
        requestId: "req-early", participantId: "p-early", participantLabel: "Early",
        requestedResourceCode: "K1", eventId: EVENT_ID, pickupPoint: PICKUP,
        eligible: true, pledgeState: "active_conditional", releaseCopyId: "c-dead", releaseResourceCode: "DEAD", waitOrder: 1,
      },
      {
        boardId: "b1", boardName: "B1", sourceOrigin: "https://b1.example", sourceRevision: "r1",
        requestId: "req-dead-end", participantId: "p-dead", participantLabel: "DeadEnd",
        requestedResourceCode: "DEAD", eventId: EVENT_ID, pickupPoint: PICKUP,
        eligible: true, pledgeState: "none", waitOrder: 2,
      },
      // Later waiter (wait 5) unlocks a 4-step chain!
      {
        boardId: "b1", boardName: "B1", sourceOrigin: "https://b1.example", sourceRevision: "r1",
        requestId: "req-deep-1", participantId: "p-d1", participantLabel: "Deep1",
        requestedResourceCode: "K1", eventId: EVENT_ID, pickupPoint: PICKUP,
        eligible: true, pledgeState: "active_conditional", releaseCopyId: "c-k2", releaseResourceCode: "K2", waitOrder: 5,
      },
      {
        boardId: "b1", boardName: "B1", sourceOrigin: "https://b1.example", sourceRevision: "r1",
        requestId: "req-deep-2", participantId: "p-d2", participantLabel: "Deep2",
        requestedResourceCode: "K2", eventId: EVENT_ID, pickupPoint: PICKUP,
        eligible: true, pledgeState: "active_conditional", releaseCopyId: "c-k3", releaseResourceCode: "K3", waitOrder: 6,
      },
      {
        boardId: "b1", boardName: "B1", sourceOrigin: "https://b1.example", sourceRevision: "r1",
        requestId: "req-deep-3", participantId: "p-d3", participantLabel: "Deep3",
        requestedResourceCode: "K3", eventId: EVENT_ID, pickupPoint: PICKUP,
        eligible: true, pledgeState: "active_conditional", releaseCopyId: "c-k4", releaseResourceCode: "K4", waitOrder: 7,
      },
      {
        boardId: "b1", boardName: "B1", sourceOrigin: "https://b1.example", sourceRevision: "r1",
        requestId: "req-deep-4", participantId: "p-d4", participantLabel: "Deep4",
        requestedResourceCode: "K4", eventId: EVENT_ID, pickupPoint: PICKUP,
        eligible: true, pledgeState: "none", waitOrder: 8,
      },
    ],
  });

  const ev = result.evaluations[0];
  assert.equal(ev.maxRecipients, 4);
  assert.deepEqual(ev.bestPath.steps.map((s) => s.recipientLabel), ["Deep1", "Deep2", "Deep3", "Deep4"]);
  // Shorter greedy path is still available as an alternative if donor prefers it
  assert.ok(ev.alternativePaths.some((p) => p.recipientCount === 2 && p.steps[0].recipientLabel === "Early"));
});

test("12. Bounded search truncates cleanly and marks best_found_so_far with disclosed limit", () => {
  const result = solveRelayPlan({
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    candidates: canonicalCandidates(),
    records: canonicalRecords(),
    limits: { maxStates: 2, maxDepth: 2 },
  });

  assert.equal(result.truncated, true);
  assert.equal(result.status, "best_found_so_far");
  assert.ok(result.truncationReasons.length > 0);
  assert.ok(result.truncationReasons.some((r) => /cap reached/i.test(r)));
});

test("13. Non-book domain test: School uniforms in different sizes (S, M, L, XL)", () => {
  const uniformEvent = "UNIFORM-SWAP-2026";
  const uniformDesk = "High School Hall · Table 2";

  const result = solveRelayPlan({
    eventId: uniformEvent,
    pickupPoint: uniformDesk,
    candidates: [
      { candidateId: "u-xl", copyId: "blazer-new-xl", resourceCode: "BLAZER_XL", label: "School Blazer (Size XL)" },
      { candidateId: "u-s", copyId: "blazer-new-s", resourceCode: "BLAZER_S", label: "School Blazer (Size S)" },
    ],
    records: [
      // Growing Grade 11 student needs XL, releases outgrown L
      {
        boardId: "senior-house", boardName: "Senior House", sourceOrigin: "https://senior.school.example", sourceRevision: "u-r1",
        requestId: "u-req-1", participantId: "fam-1", participantLabel: "Student K (Gr 11)",
        requestedResourceCode: "BLAZER_XL", eventId: uniformEvent, pickupPoint: uniformDesk,
        eligible: true, pledgeState: "active_conditional", releaseCopyId: "blazer-k-l", releaseResourceCode: "BLAZER_L", waitOrder: 2,
      },
      // Grade 9 student needs L, releases outgrown M
      {
        boardId: "middle-house", boardName: "Middle House", sourceOrigin: "https://middle.school.example", sourceRevision: "u-r1",
        requestId: "u-req-2", participantId: "fam-2", participantLabel: "Student R (Gr 9)",
        requestedResourceCode: "BLAZER_L", eventId: uniformEvent, pickupPoint: uniformDesk,
        eligible: true, pledgeState: "active_conditional", releaseCopyId: "blazer-r-m", releaseResourceCode: "BLAZER_M", waitOrder: 3,
      },
      // Grade 7 student needs M, releases outgrown S
      {
        boardId: "junior-house", boardName: "Junior House", sourceOrigin: "https://junior.school.example", sourceRevision: "u-r1",
        requestId: "u-req-3", participantId: "fam-3", participantLabel: "Student T (Gr 7)",
        requestedResourceCode: "BLAZER_M", eventId: uniformEvent, pickupPoint: uniformDesk,
        eligible: true, pledgeState: "active_conditional", releaseCopyId: "blazer-t-s", releaseResourceCode: "BLAZER_S", waitOrder: 4,
      },
      // Incoming Grade 5 student needs S, nothing to give
      {
        boardId: "junior-house", boardName: "Junior House", sourceOrigin: "https://junior.school.example", sourceRevision: "u-r1",
        requestId: "u-req-4", participantId: "fam-4", participantLabel: "Student N (Gr 5)",
        requestedResourceCode: "BLAZER_S", eventId: uniformEvent, pickupPoint: uniformDesk,
        eligible: true, pledgeState: "none", waitOrder: 1,
      },
    ],
  });

  assert.equal(result.recommendedCandidateId, "u-xl");
  assert.equal(byCode(result, "BLAZER_XL").maxRecipients, 4);
  assert.equal(byCode(result, "BLAZER_S").maxRecipients, 1);
  assert.deepEqual(
    byCode(result, "BLAZER_XL").bestPath.steps.map((s) => s.resourceCode),
    ["BLAZER_XL", "BLAZER_L", "BLAZER_M", "BLAZER_S"],
  );
});

test("14. Fourth board adapter integrates cleanly without modifying solver", () => {
  const fourthAdapter = {
    boardId: "ridge-coop",
    boardName: "Ridge Study Cooperative",
    sourceOrigin: "https://ridge.campus.example",
    normalizeRecord(raw, ctx) {
      const map = { "ISBN-CPP5": "CPP5", "ISBN-ALG2": "ALG2" };
      const reqCode = map[raw.want];
      if (!reqCode) return { ok: false, code: "UNKNOWN_TAG", reason: `Unknown tag ${raw.want}` };
      return {
        ok: true,
        record: {
          boardId: this.boardId,
          boardName: this.boardName,
          sourceOrigin: this.sourceOrigin,
          sourceRevision: ctx.sourceRevision,
          requestId: raw.id,
          participantId: raw.studentId,
          participantLabel: raw.alias,
          requestedResourceCode: reqCode,
          requestedRawLabel: raw.want,
          requestedRule: `Ridge table: ${raw.want} -> ${reqCode}`,
          eventId: ctx.eventId,
          pickupPoint: ctx.pickupPoint,
          eligible: true,
          pledgeState: raw.give ? "active_conditional" : "none",
          releaseCopyId: raw.giveCopyId || null,
          releaseResourceCode: raw.give ? map[raw.give] : null,
          waitOrder: raw.pos,
        },
      };
    },
  };

  const batch = normalizeBoardBatch(
    fourthAdapter,
    [
      { id: "req-ridge-v", studentId: "student-v", alias: "Viku", want: "ISBN-CPP5", give: "ISBN-ALG2", giveCopyId: "copy-ridge-alg2-v", pos: 8 },
      { id: "req-ridge-w", studentId: "student-w", alias: "Wati", want: "ISBN-ALG2", pos: 9 },
      { id: "req-ridge-bad", studentId: "student-bad", alias: "Bad", want: "ISBN-UNKNOWN", pos: 10 },
    ],
    { sourceRevision: "ridge-r1", eventId: EVENT_ID, pickupPoint: PICKUP },
  );

  assert.equal(batch.records.length, 2);
  assert.equal(batch.rejected.length, 1);

  const result = solveRelayPlan({
    eventId: EVENT_ID,
    pickupPoint: PICKUP,
    candidates: canonicalCandidates(),
    records: [...canonicalRecords(), ...batch.records],
  });

  // With the 4th board, OS3 now extends to 5 students (Azo -> Livi -> Tia -> Viku -> Wati)!
  assert.equal(byCode(result, "OS3").maxRecipients, 5);
  assert.equal(byCode(result, "NET4").maxRecipients, 3);
  assert.equal(byCode(result, "CPP5").maxRecipients, 2);
});

test("15. resolveApprovedRecordIds rejects invented or unverified IDs", () => {
  const approved = new Map(canonicalRecords().map((r) => [r.requestId, r]));
  const res = resolveApprovedRecordIds(["req-town-azo", "req-hallucinated-999", "req-hill-livi"], approved);

  assert.equal(res.ok, false);
  assert.deepEqual(res.rejectedIds, ["req-hallucinated-999"]);
  assert.deepEqual(res.resolvedRecords.map((r) => r.requestId), ["req-town-azo", "req-hill-livi"]);
  assert.ok(res.issues.some((i) => i.code === "UNVERIFIED_RECORD_ID"));
});
