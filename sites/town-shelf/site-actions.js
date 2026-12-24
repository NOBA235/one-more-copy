// Registers Town Shelf's local website actions with the Open Agentic Web browser runtime.
import { App } from "./js/town-page.js";

class TownSiteActions {
  static registerActions(actions) {
    actions.register(TownSiteActions.getBoardStateAction());
    actions.register(TownSiteActions.validateCatalogEditionAction());
    actions.register(TownSiteActions.compareOptionsAction());
    actions.register(TownSiteActions.saveDraftPlanAction());
  }

  static getBoardStateAction() {
    return {
      name: "get_board_state",
      description:
        "Read Town Shelf's local exact-edition catalog (OS3, DB2, NET4, CPP5, plus legacy OS2), Town's local requests and pledges, verified evidence collected from approved peer boards, partner site links, current planner comparison, and draft version. Call before answering or saving, and again in every turn that needs the current version.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: () => App.page.getBoardStateForAgent(),
    };
  }

  static validateCatalogEditionAction() {
    return {
      name: "validate_catalog_edition",
      description:
        "Validate a textbook title, edition number, or code (such as 'OS3', 'OS2', or 'Operating Systems 2nd edition') against Town Shelf's exact-edition catalog. Confirms incompatible near-matches (OS2 != OS3) and flags ambiguous titles missing an edition.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["query"],
        properties: {
          query: {
            type: "string",
            minLength: 1,
            maxLength: 100,
            description: "Edition code or title with edition to verify in Town Shelf's catalog.",
          },
        },
      },
      execute: (args) => App.page.validateCatalogEdition(args.query),
    };
  }

  static compareOptionsAction() {
    return {
      name: "compare_options",
      description:
        "Run the exact relay-core handoff solver on verified records in the caller-side evidence store and update the visible Town Shelf planner. Call it only when the visitor asks to compare donor textbook options, exclude a board, drop a pledge, or test an alternative edition such as OS2. Never invent record IDs.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          candidateCodes: {
            type: "array",
            minItems: 1,
            maxItems: 6,
            items: { type: "string", minLength: 2, maxLength: 20 },
            description: "Exact edition codes to compare (for example ['OS3','NET4','CPP5'] or ['OS2','NET4','CPP5']).",
          },
          excludedBoardIds: {
            type: "array",
            maxItems: 10,
            items: { type: "string", minLength: 1, maxLength: 80 },
            description: "Optional board IDs to exclude (for example ['hill-book-bank']).",
          },
          droppedPledgeCopyIds: {
            type: "array",
            maxItems: 10,
            items: { type: "string", minLength: 1, maxLength: 120 },
            description: "Optional pledged copy IDs to drop in a what-if simulation (for example ['copy-hill-net4-livi']).",
          },
          selectedCode: {
            type: "string",
            minLength: 2,
            maxLength: 20,
            description: "Optional candidate code to highlight in the handoff view.",
          },
          recordIds: {
            type: "array",
            maxItems: 50,
            items: { type: "string", minLength: 1, maxLength: 120 },
            description: "Optional verified request IDs from tool results; unverified IDs are rejected.",
          },
        },
      },
      execute: (args) => App.page.compareOptions(args),
    };
  }

  static saveDraftPlanAction() {
    return {
      name: "save_draft_plan",
      description:
        "Save a local donor handoff proposal in this browser tab for printing (no external write, payment, or real reservation). First ask for donorLabel and candidateCode. In the same turn, call website_get_board_state first for the current version and pass it as expectedVersion. The browser asks the visitor to confirm before saving.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["donorLabel", "candidateCode", "expectedVersion"],
        properties: {
          donorLabel: {
            type: "string",
            minLength: 1,
            maxLength: 60,
            description: "Short donor display name or initials (no email, phone, or payment info).",
          },
          candidateCode: {
            type: "string",
            enum: App.page.validSaveCodes(),
            description: "Exact active textbook edition code to sponsor (OS3, NET4, CPP5, or DB2).",
          },
          note: {
            type: "string",
            maxLength: 240,
            description: "Optional short note for the printed handoff sheet.",
          },
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "Latest version from website_get_board_state or website_compare_options in this turn.",
          },
        },
      },
      execute: (args) => App.page.saveDraftPlan(args),
    };
  }
}

export const registerActions = TownSiteActions.registerActions;
