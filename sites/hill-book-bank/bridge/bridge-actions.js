// Approved public reads shared by Hill Book Bank through its cross-origin action bridge.
// Strictly origin-checked: only Town Shelf's exact origin is permitted to call these reads.
import { HillBoard } from "../js/hill-board.js";
import { trustedHtml } from "../runtime/trusted-types.js";

class HillBridgeActions {
  static CALLERS = ["http://127.0.0.1:8080"];
  static PAGE = new URL("../index.html", import.meta.url).href;

  static registerActions(actions) {
    actions.register(HillBridgeActions.getBoardStateAction());
    actions.register(HillBridgeActions.validateCourseLabelAction());
  }

  static getBoardStateAction() {
    return {
      name: "get_board_state",
      description:
        "Read Hill Book Bank's public course-labeled requests, conditional pledges, syllabus-to-edition mapping table, and source revision. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: HillBridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: HillBridgeActions.readBoardState,
    };
  }

  static async readBoardState() {
    const origin = new URL(HillBridgeActions.PAGE).origin;
    const board = await HillBoard.loadFresh(origin);
    const page = await HillBridgeActions.readPage(HillBridgeActions.PAGE);
    const notice = page?.getElementById("board-notice")?.textContent?.trim() || "";
    const pickupDesk = page?.getElementById("pickup-desk")?.textContent?.trim() || "";
    return {
      ...board.publicState(),
      pageFacts: {
        notice,
        pickupDesk,
        boardUrl: HillBridgeActions.PAGE,
      },
    };
  }

  static validateCourseLabelAction() {
    return {
      name: "validate_course_label",
      description:
        "Validate a course label or edition code against Hill Book Bank's published syllabus table and return schema-validated matching records or an incompatibility/ambiguity refusal.",
      effect: "read",
      availability: "bridge",
      callerOrigins: HillBridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["query"],
        properties: {
          query: {
            type: "string",
            minLength: 1,
            maxLength: 80,
            description: "Course label (such as 'DBMS II') or exact edition code.",
          },
        },
      },
      execute: async (args) => {
        const origin = new URL(HillBridgeActions.PAGE).origin;
        const board = await HillBoard.loadFresh(origin);
        return board.validateCourseLabel(args.query);
      },
    };
  }

  static async readPage(url) {
    if (typeof DOMParser === "undefined") {
      return null;
    }
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Hill Book Bank page answered ${response.status}.`);
    }
    const page = new DOMParser().parseFromString(trustedHtml(await response.text()), "text/html");
    const base = page.createElement("base");
    base.href = url;
    page.head.prepend(base);
    return page;
  }
}

export const registerActions = HillBridgeActions.registerActions;
