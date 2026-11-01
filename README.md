# SweepTracker private iPhone builds

Reviewed r26b source SHA-256: DCCCEE7671105DA8636014EDCCE1DC6771B1DD24438F34E1932A2E0366E9D399. 327 source files. No credentials, signing material, environment values, compiled output, installed dependencies, private research or Git history.

Approved focused app-only date/color/cache pass. Main deadlines use TODAY/TOMORROW/explicit date while retaining large time and secondary date. Existing model values and historical details are unchanged. Ordinary swept streets stay one yellow/green line; verified all-week No ASP streets retain lavender with a thin yellow/green sweep accent. Selection stays blue. Meters/commercial rules do not infer No ASP; unknown rules stay gray. Legend remains in Block options.

Use existing HTTP/client revalidation and IndexedDB stores for source-versioned exact-input public geometry/rules/history caching. Shared one-minute operational cache retains successful verification time and separately records failed attempts. NYC midnight, geometry changes, dataset revisions and subscriber cancellation are covered. Manual block refresh revalidates current status while reusing unchanged static/history. No new network architecture or data reprocessing.

All 284 exact staged app/native checks, TypeScript, focused lint, production mobile build and controlled renderer checks pass. Test harnesses use isolated explicit fixtures/simulated SDK outside source. Real iPhone map appearance and cold/warm performance remain owner QA. Website, analytics, sweepData.json, timing calculations, nearby ranking, native runtime/dependencies and services/keys unchanged. Billing stays unconfigured.

Use only the existing manual internal iPhone QA workflow, Mac mini M2, 15-minute cap and included free quota ($0). Existing signing configuration and owner-only Daniel QA group only. No automatic trigger, paid subscription, public release, external review or new invitations. Only this approved private repository receives source updates.

The first CI attempt stopped at a test whose source inputs had been warmed by another test. This retry isolates those synthetic inputs and makes npm/CI discover every app test with per-file cache isolation and four workers. All 284 exact staged tests pass. No product-code changes from r26.
