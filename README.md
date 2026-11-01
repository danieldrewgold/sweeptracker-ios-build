# SweepTracker private iPhone builds

Reviewed r25 source SHA-256: DA483196D7552D76653E9656A566953CD4D963D2E6B598D1F3E0C3B8DFA4E345. 319 source files. No signing keys, credentials, local environments, installed dependencies, compiled output, private research or Git history.

Approved app-only map-color pass: the selected segment remains blue above street layers after recorded sweeps and viewport additions. Neighbor sweeps retain yellow/green. Lavender neighbors require complete matched current sign records for both curbs, zero unassigned signs/unresolved ASP parsing, and no ASP windows across any weekday. Metered/commercial status does not imply No ASP. Unknown, one-curb, empty and legacy records do not invent coverage.

Additive sign coverage metadata uses unchanged queries/matching. Shared verified schedule caching publishes updates and clears. Low-priority sign-only lookups run after settling with eight nearby candidates and two concurrent reads maximum across viewport changes, ten-minute failed/incomplete backoff and bounded attempts. No citywide scan or historical prefetch. Selection, live status and Map loading never wait on this work.

All 274 app/native checks, TypeScript, focused lint, production mobile build and controlled renderer/cache tests pass. Test fixtures and simulated SDK are isolated outside this source. Actual Apple map rendering and touch remain owner iPhone QA. No new curb labels, historical data/model/timing/nearby-ranking changes, native runtime/dependency changes, website or analytics changes, service/key changes or historical reprocessing. Billing remains unconfigured.

Use only the existing manual internal iPhone QA workflow, Mac mini M2 with a 15-minute cap, included free quota ($0) and existing signing configuration. No paid subscription, automatic trigger, public submission, external review or new invitations. Assign only the existing owner-only Daniel QA group. Only this approved private repository receives source updates.
