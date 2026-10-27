# SweepTracker private iPhone builds

Separate from the live website. Reviewed r8 source SHA-256: 2A303E88089C895C9C564AEA85E3F4E4ED3A89538DBF85B5E56116C9FA386054. The source snapshot excludes credentials, local environments, dependencies, compiled output, research and Git history.

Daniel approved this Map/search/location update after testing build 1.0 (4). Normal startup opens Map with saved-block context and keeps the dashboard on Today. Address suggestions appear while typing with cancellation, stale-result protection and keyboard selection. 16 px search inputs prevent iPhone focus magnification; selection cameras preserve street context. Find parking requests GPS first, waits for a fresh-enough fix, and offers explicit recovery without moving the saved car. Posted schedules can paint before slower history. Native Design demo entry is removed; Settings opens the official annual suspension calendar.

All 86 app and 33 native tests, TypeScript, focused lint and app-only production build pass. Controlled 390x844 and 375x667 browser checks cover suggestions, input sizing, saved car restoration, GPS-first discovery, denial/fallback, late results, progressive data and native details. QA uses a clearly labeled fake SDK outside this source bundle. Actual iPhone keyboard/GPS/Maps performance still needs owner testing. See mobile/docs/map-search-pass-2026-10-27.md after extraction.

200 W 39 St resolves to physicalid 1794 between Seventh and Eighth Avenue. The city ASP feed returns no matching signs for that span. Adjacent Eighth-to-Ninth signs are rejected, not borrowed; the app explains the source gap. The website parser is unchanged.

Both workflows remain manual on Mac mini M2 with a 15-minute cap and included free quota only ($0). No automatic trigger, paid subscription, email publishing, external beta review or public App Store submission is configured. Export is TestFlight Internal Only; upload is for Apple processing, followed by manual assignment to the existing owner-only Daniel QA group. Signing access and integration are unchanged.

Bundle identifier nyc.sweeptracker.app, App Store record 6825615284. Maps is required and uses the existing isolated HTTPS token service; billing remains unconfigured. No private key enters a build variable or binary. The original website, analytics, sweepData.json, Maps service/credentials and original-repository push remain unchanged. Only this approved private repository receives source updates.
