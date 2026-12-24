// Public read-only bridge exposed by Town Shelf for other Open Agentic Web callers.
// Exposes ONLY Town Shelf's public local catalog and requests (never visitor drafts or peer evidence).
import { TownBoard } from "../js/town-board.js";

class TownBridgeActions {
  static CALLERS = ["*"];
  static PAGE = new URL("../index.html", import.meta.url).href;

  static registerActions(actions) {
    actions.register(TownBridgeActions.getBoardStateAction());
    actions.register(TownBridgeActions.validateCatalogEditionAction());
  }

  static getBoardStateAction() {
    return {
      name: "get_board_state",
      description:
        "Read Town Shelf's public exact-edition catalog, local requests, conditional pledges, and source revision. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: TownBridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: async () => {
        const origin = new URL(TownBridgeActions.PAGE).origin;
        const board = await TownBoard.loadFresh(origin);
        return board.publicState();
      },
    };
  }

  static validateCatalogEditionAction() {
    return {
      name: "validate_catalog_edition",
      description:
        "Validate a textbook edition code or title+edition against Town Shelf's exact-edition catalog.",
      effect: "read",
      availability: "bridge",
      callerOrigins: TownBridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["query"],
        properties: {
          query: {
            type: "string",
            minLength: 1,
            maxLength: 100,
            description: "Exact edition code or title with edition.",
          },
        },
      },
      execute: async (args) => {
        const origin = new URL(TownBridgeActions.PAGE).origin;
        const board = await TownBoard.loadFresh(origin);
        return board.validateCatalogEdition(args.query);
      },
    };
  }
}

export const registerActions = TownBridgeActions.registerActions;
