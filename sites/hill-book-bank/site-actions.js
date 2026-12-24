// Registers Hill Book Bank's local page actions with the Open Agentic Web browser runtime.
import { App } from "./js/hill-page.js";

class HillSiteActions {
  static registerActions(actions) {
    actions.register(HillSiteActions.getBoardStateAction());
    actions.register(HillSiteActions.validateCourseLabelAction());
    actions.register(HillSiteActions.saveDraftInquiryAction());
  }

  static getBoardStateAction() {
    return {
      name: "get_board_state",
      description:
        "Read Hill Book Bank's course-labeled requests, conditional pledges, published syllabus-to-edition mapping table, source revision, page facts, and current draft version. Call this before answering about requests, pledges, or course codes, and again in any turn that needs the latest version.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: () => App.page.getLiveState(),
    };
  }

  static validateCourseLabelAction() {
    return {
      name: "validate_course_label",
      description:
        "Validate a course label (such as 'DBMS II', 'NetLab IV', 'Intro C++ V', 'OS Core II') or edition code against Hill Book Bank's syllabus table. Returns the canonical edition code and matching board records, or rejects incompatible and ambiguous labels.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["query"],
        properties: {
          query: {
            type: "string",
            minLength: 1,
            maxLength: 80,
            description: "Course label or canonical edition code to check against Hill's syllabus table.",
          },
        },
      },
      execute: (args) => App.page.validateCourseLabel(args.query),
    };
  }

  static saveDraftInquiryAction() {
    return {
      name: "save_draft_inquiry",
      description:
        "Save a local demo inquiry note on Hill Book Bank's page (no external submission or reservation). First ask for visitorLabel and courseLabel. In the same turn, call website_get_board_state first for the current version and pass it as expectedVersion. The browser asks the visitor to confirm before saving.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["visitorLabel", "courseLabel", "expectedVersion"],
        properties: {
          visitorLabel: {
            type: "string",
            minLength: 1,
            maxLength: 60,
            description: "Short display name or initials (no email or phone).",
          },
          courseLabel: {
            type: "string",
            enum: App.page.validCourseLabels(),
            description: "Active Hill course label from website_get_board_state.",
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

export const registerActions = HillSiteActions.registerActions;
