// Approved public reads shared by River Exchange through its cross-origin action bridge.
// Strictly origin-checked: only Town Shelf's exact origin is permitted to call these reads.
import { RiverBoard } from "../js/river-board.js";
import { trustedHtml } from "../runtime/trusted-types.js";

class RiverBridgeActions {
  static CALLERS = ["http://127.0.0.1:8080"];
  static PAGE = new URL("../index.html", import.meta.url).href;

  static registerActions(actions) {
    actions.register(RiverBridgeActions.getBoardStateAction());
    actions.register(RiverBridgeActions.validateTitleEditionAction());
  }

  static getBoardStateAction() {
    return {
      name: "get_board_state",
      description:
        "Read River Exchange's public title-and-edition requests, conditional pledges, edition catalog, and source revision. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: RiverBridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: RiverBridgeActions.readBoardState,
    };
  }

  static async readBoardState() {
    const origin = new URL(RiverBridgeActions.PAGE).origin;
    const board = await RiverBoard.loadFresh(origin);
    const page = await RiverBridgeActions.readPage(RiverBridgeActions.PAGE);
    const notice = page?.getElementById("board-notice")?.textContent?.trim() || "";
    const pickupDesk = page?.getElementById("pickup-desk")?.textContent?.trim() || "";
    return {
      ...board.publicState(),
      pageFacts: {
        notice,
        pickupDesk,
        boardUrl: RiverBridgeActions.PAGE,
      },
    };
  }

  static validateTitleEditionAction() {
    return {
      name: "validate_title_edition",
      description:
        "Validate a textbook title and exact integer edition against River Exchange's edition catalog and return verified records or an incompatibility/ambiguity refusal.",
      effect: "read",
      availability: "bridge",
      callerOrigins: RiverBridgeActions.CALLERS,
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
            description: "Exact edition number.",
          },
        },
      },
      execute: async (args) => {
        const origin = new URL(RiverBridgeActions.PAGE).origin;
        const board = await RiverBoard.loadFresh(origin);
        return board.validateTitleEdition(args.title, args.edition);
      },
    };
  }

  static async readPage(url) {
    if (typeof DOMParser === "undefined") {
      return null;
    }
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`River Exchange page answered ${response.status}.`);
    }
    const page = new DOMParser().parseFromString(trustedHtml(await response.text()), "text/html");
    const base = page.createElement("base");
    base.href = url;
    page.head.prepend(base);
    return page;
  }
}

export const registerActions = RiverBridgeActions.registerActions;
