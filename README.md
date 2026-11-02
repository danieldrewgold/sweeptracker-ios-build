# SweepTracker private iPhone builds

Reviewed r27 source SHA-256: D493CEA6C85FEF305BB20A4BB1A802C93E3E32E5BE2AC503AE21B2740408CF99. 328 source files.

November 2, 2026: banner safe-area layout fix only, based on the delivered TestFlight 1.0 (26) source at private commit 515b9bbe72547e1ddd5f06989acf8ca35adc5b1d. Exactly three runtime files differ: SuspensionBanner.tsx, suspensions.css and maps/mapOverview.css. Map and Alerts place the suspension banner below the iOS safe area, with a contained 44px close target, wrapping text and smooth dismissal with reduced-motion support. Other screens retain header safe-area handling. Normal-day Map and Alerts geometry matches the original.

Calendar/status logic, banner wording, dismissal storage, map/data/gesture handlers, native runtime/dependencies, website, sweepData.json and services/keys are unchanged. Pending billing and app analytics preparation are not included. Billing remains unconfigured in this build.

TypeScript, focused lint, mobile production build, existing suspension tests and isolated before/after layout checks pass. Exact staged app/native regression results are recorded before upload. Physical iPhone status-bar/orientation/touch behavior remains owner QA.

Use only the existing manual internal iPhone QA workflow, Mac mini M2, 15-minute cap and included free quota ($0). Existing signing configuration and owner-only Daniel QA group only. No automatic trigger, paid plan, public release, external review or new invitations. No credentials, environment values, installed dependencies, compiled output, research or Git history are included.
