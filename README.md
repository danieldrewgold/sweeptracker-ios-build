# SweepTracker private iPhone builds

This private repository is separate from the live website. Reviewed r7 source SHA-256: D4BCB40506C58B0FA70F43ADE2A5B48A9E787DA12DEE20A1C2091CA662A8C9BB. The source snapshot excludes credentials, local environments, dependencies, compiled output, research and Git history.

Daniel approved smoothing the brief Home and Map loading transitions. This snapshot uses the existing radar icon on the native navy launch screen with no forced duration, keeps Home's layout and known address while data loads, and keeps Map search/canvas/sheet in place during authorization. A small map hint appears only after 450ms without delaying ready content. Native authorization prefetch uses the existing memory cache, and matching MapKit script preload overlaps the SDK download with authorization. GPS does not start automatically. Existing error/retry and saved-car behavior remain.

All 79 app and 33 native tests, mobile TypeScript, focused lint and app-only web build pass. Controlled 390x844 and 375x667 browser checks cover slow startup/data/authorization, retry recovery, stable search/sheet positions and SDK instance retention. The QA fixture uses clearly labeled simulated data and is outside this source bundle. Xcode compilation and physical iPhone startup smoothness still need confirmation. See mobile/docs/loading-polish-2026-10-27.md after extraction.

The separate native Maps service is enabled and Apple's bootstrap accepts its exact capacitor://localhost origin. Production keys stay on the server; no private key enters a build variable or binary. Build 1.0 (3) is already available in the owner-only Daniel QA TestFlight group; this is the next approved internal update.

Both workflows remain manual on Mac mini M2 with a 15-minute cap and included free quota only ($0). No automatic trigger, paid subscription, email publishing, external beta review or public App Store submission is configured. Export is TestFlight Internal Only; upload is for Apple processing, followed by manual assignment to the existing owner-only Daniel QA group. Signing access and integration are unchanged.

Bundle identifier nyc.sweeptracker.app, App Store record 6825615284. Maps is required; billing remains unconfigured. The original website repository, analytics and sweepData.json remain unchanged and unpushed. The maps-service folder and server credentials are unchanged in this update.
