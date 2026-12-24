// Registers River Exchange's local page actions with the Open Agentic Web browser runtime.
import { App } from "./js/river-page.js";

class RiverSiteActions {
  static registerActions(actions) {
    actions.register(RiverSiteActions.getBoardStateAction());
    actions.register(RiverSiteActions.validateTitleEditionAction());
    actions.register(RiverSiteActions.saveDraftInquiryAction());
  }

  static getBoardStateAction() {
    return {
      name: "get_board_state",
      description:
        "Read River Exchange's title-and-edition requests, conditional pledges, edition catalog (including incompatible near-match editions), source revision, page facts, and current draft version. Call before answering about requests or editions, and again in any turn needing the latest version.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: () => App.page.getLiveState(),
    };
  }

  static validateTitleEditionAction() {
    return {
      name: "validate_title_edition",
      description:
        "Validate a textbook title plus exact integer edition number against River Exchange's edition catalog. Returns the verified canonical code and matching records, or rejects mismatched near-match editions (such as Computer Networks edition 3 or Operating Systems edition 2) and missing edition numbers.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["title"],
        properties: {
          title: {
            type: "string",
            minLength: 1,
            maxLength: 100,
            description: "Exact textbook title such as 'Computer Networks' or 'C++ Foundations'.",
          },
          edition: {
            type: "integer",
            minimum: 1,
            maximum: 20,
            description: "Exact edition number (omit only if visitor did not specify one, which triggers an ambiguity check).",
          },
        },
      },
      execute: (args) => App.page.validateTitleEdition(args.title, args.edition),
    };
  }

  static saveDraftInquiryAction() {
    return {
      name: "save_draft_inquiry",
      description:
        "Save a local demo inquiry note on River Exchange's page (no external submission or reservation). First ask for visitorLabel, title, and edition. In the same turn, call website_get_board_state first for the current version and pass it as expectedVersion. The browser asks the visitor to confirm before saving.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["visitorLabel", "title", "edition", "expectedVersion"],
        properties: {
          visitorLabel: {
            type: "string",
            minLength: 1,
            maxLength: 60,
            description: "Short display name or initials (no email or phone).",
          },
          title: {
            type: "string",
            enum: App.page.validTitles(),
            description: "Textbook title from website_get_board_state.",
          },
          edition: {
            type: "integer",
            minimum: 1,
            maximum: 20,
            description: "Active edition integer for the chosen title.",
          },
          note: {
            type: "string",
            maxLength: 240,
            description: "Optional short note about the exchange day (no personal contact info).",
          },
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "Current version from website_get_board_state in this turn.",
          },
        },
      },
      execute: (args) => App.page.saveDraftInquiry(args),
    };
  }
}

export const registerActions = RiverSiteActions.registerActions;
