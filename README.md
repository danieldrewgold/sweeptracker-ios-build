# SweepTracker private iPhone builds

Reviewed r24 source SHA-256: 64D1CE7C6AD1E043A181B0250B540BF96CF5931650F85F5CADC5A492296D7E3C. 314 source files. No signing keys, credentials, local environments, dependencies, compiled output, private research or Git history.

Approved focused app-only UX/reliability polish: one-shot authorized Map initialization and intentional recentering; manual camera/selection survives late GPS/heading and tab return; transient accuracy-gated curb suggestion with explicit fallback and correction; simplified Save Spot; retained Find Parking results; consumer history/details hierarchy with deeper sources; actionable inactive My Car; quiet accessible shared close controls; production/internal UI gating. Native location metadata is foreground-only and bounded, reads existing authorization without asking, and is never persisted. No new curb map labels.

267 app/native checks, TypeScript, focused lint, production mobile build and controlled actual-component phone checks cover the behavior. Simulated GPS/MapKit and public timing fixtures are isolated outside this source. Actual OS permission behavior and physical curb accuracy remain owner iPhone QA.

Historical/timing runtime (25 files), sweepData.json, nearby-ranking algorithm, MapKit loading/authorization, dependencies, public website and analytics are unchanged. No historical dataset downloads/reprocessing or Smart Move By math/buffer changes. Billing runtime changes are consumer error copy only; no prices, products or entitlement behavior changes. Services/keys stay unchanged.

Use only the existing manual internal iPhone QA workflow, Mac mini M2 with a 15-minute cap, included free quota ($0) and existing signing configuration. No paid subscription, automatic trigger, public submission, external review or new invitations. Assign only the existing owner-only Daniel QA group. Only this approved private repository receives source updates. Billing remains unconfigured.
