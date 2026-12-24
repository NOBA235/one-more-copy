import React from "react";
import { createRoot } from "react-dom/client";
import { PlannerApp } from "./App.js";

const container = document.getElementById("planner-root");
if (container) {
  createRoot(container).render(
    <React.StrictMode>
      <PlannerApp />
    </React.StrictMode>,
  );
}
