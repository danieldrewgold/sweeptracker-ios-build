# SweepTracker private iPhone builds

Reviewed build-32 source SHA256: deac6883dd6d3bf45a1df9e9ed5c0546d5c2073eb0a5bdfb9121ef1d75ea116e. 376 source files. Based on the successfully compiled push-enabled native candidate, private revision 92b978e.

Clarify historical ticket timing without changing the existing screen design or timing models. Separate usual individual-ticket quartiles, matching-curb post-sweep counts, limited weekday history and a daily-last-ticket percentile. Preserve the older street-wide percentage separately with its more-than-15-minute definition and actual denominator. Remove misleading normal-finishing-time claims from history, return status and prepared return notification copy. No change to recommendations, buffers, send times, preferences, Alerts, maps, historical datasets or services/keys.

Reuse of the cached newer W97 pilot confirms early-plus-late timestamp groups in 9/45 old versus 7/38 newer matching ticket-days. Small weekday splits are not presented as stable parking probabilities. No new data download or full rebuild. Private raw/audit/issuer records are excluded.

Validation: 342 exact staged tests, strict TypeScript, focused integration lint and production mobile build. 480 return/notification numerical/state/job comparisons match the previous candidate. 66 protected website/analytics files and both historical datasets unchanged. Controlled native-component phone checks are separate from actual iPhone testing and push delivery.

Keep the existing push profile/certificate and public RevenueCat catalog connection. Background service remains disabled, no cron or functional enrollment, delivery readiness false. Existing manual owner-only Daniel QA workflow, included free quota ($0), no public release/new invitations/paid plans/original-repository push.
