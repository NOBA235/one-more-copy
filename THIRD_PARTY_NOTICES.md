# Third-Party Notices and Attribution

One More Copy is original open-source software licensed under the Apache License, Version 2.0 (see `LICENSE`).

This project integrates and references the following third-party open-source components, preserving all original licenses and notices:

## Cognizant AI Labs — Open Agentic Web (`agentic-web`) & `nsDeploy` Browser Runtime
- **Source:** https://github.com/cognizant-ai-labs/agentic-web
- **Upstream Runtime:** https://github.com/cognizant-ai-lab/nsdeploy (commit `53a787c`, 2026-11-11, with `agentify-website` runtime additions)
- **License:** Apache License, Version 2.0 (preserved verbatim in `sites/*/runtime/LICENSE.txt` and `LICENSE`)
- **Integration:**
  - `sites/town-shelf/runtime/`, `sites/hill-book-bank/runtime/`, and `sites/river-exchange/runtime/` are unmodified copies of `skills/agentify-website/runtime/`.
  - `skills/agentify-website/scripts/build_network.mjs`, `serve_site.mjs`, and `check_partner.mjs` are invoked unchanged for building, checking, and locally serving the three agentic websites.
  - `conformance/check_site.mjs` is invoked unchanged to verify Stage 1 conformance on all three origins.

## React, Vite, and TypeScript (Build & UI Tooling for Town Shelf Planner)
- **React & ReactDOM:** MIT License — Meta Platforms, Inc. and affiliates.
- **Vite:** MIT License — Evan You and Vite contributors.
- **TypeScript:** Apache License, Version 2.0 — Microsoft Corporation.
