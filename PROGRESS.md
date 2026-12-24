# One More Copy — Progress Log

## Upstream Reference Recorded
- Repository: `cognizant-ai-labs/agentic-web` (local checkout in project tree, commit `337855d` initial import of upstream MVP Profile 0.3, dated 18 Nov 2026)
- Browser runtime: `skills/agentify-website/runtime/` (nsdeploy commit `53a787c`, Apache 2.0, copied unchanged into each site's `runtime/` folder)
- Spec target: Worldwide Agentic Web Minimum Viable Specification, MVP Profile 0.3
- Upstream directories (`conformance/`, `docs/`, `examples/`, `skills/`, `tests/`) kept completely unmodified.

## Milestones
- [x] Studied `Prompt.md`, MVP Profile 0.3 spec, `agentify-website` skill, `linking.md`, `site_actions.md`, `network_design.md`, `bundle_and_hosting.md`, `conformance/README.md`, `conformance/how_it_works.md`, and `runtime/` internals.
- [ ] Milestone 1: `packages/relay-core` (generic exact bounded solver, JSON schema, TypeScript types, 4th-board adapter, runnable sample, full test suite).
- [ ] Milestone 2: Peer sites (`sites/hill-book-bank` on `localhost:8081`, `sites/river-exchange` on `[::1]:8083`) with distinct stock formats, 2-agent Neuro SAN networks, strict bridges, and Node tests.
- [ ] Milestone 3: Main site (`sites/town-shelf` on `127.0.0.1:8080` + React/TS/Vite planner in `apps/town-shelf-src`) with library exhibition aesthetic, strict live vs example separation, EvidenceStore, "How we know" drawer, review/confirm modal, printable handoff sheet, and 2-agent Neuro SAN network calling both peers.
- [ ] Milestone 4: One-command 3-origin runner, optional same-origin inference relay, production deployment builder, and static hosting configs.
- [ ] Milestone 5: Official `build_network.mjs --check`, `check_partner.mjs`, `conformance/check_site.mjs --local-site` on all 3 origins, and real 3-origin Chrome E2E tests.
- [ ] Milestone 6: Responsive screenshots (360 / 768 / 1440 px), UX polish, README, Architecture, Judge Guide, Devpost draft, and 105-second Demo Script.
