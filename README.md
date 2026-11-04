# SweepTracker private iPhone builds

Reviewed build-30 source SHA-256: 7e7698c5dc95dd55974aeecca882736c81cbc660a7d04b65c5cbbe0aba748bdf. 372 source files.

November 4, 2026: native push-signing integration, based on owner-accepted build 29. Preserve original Alerts, Smart Move By, original reminder planner, stored choices and both historical datasets. Add the reviewed native Keychain identity/outbox/APNs bridge. The separate Supabase return service remains disabled, with no cron or functional enrollment; new return choices remain unavailable until actual closed-app delivery is verified. Connect the existing RevenueCat public SDK/catalog for sandbox QA, annual Best Value, $39.99/year or $4.99/month with eligible seven-day trials confirmed by Apple metadata. No real purchase or delivery is claimed.

Owner approved saving Push Notifications and regenerating the App Store profile with the existing certificate. Verified production push profile is explicitly pinned as sweeptracker-app-store-push with sweeptracker-distribution.

Validation: 337 exact staged tests, strict mobile TypeScript and production mobile build pass. Core timing/data, original Alerts, reminder runtime, preferences and storage are byte-identical to accepted build 29. Protected website/analytics files remain unchanged. Pending analytics and private ticket/issuer research are excluded. No secrets or provisioning profiles in this archive. Physical iPhone purchase/push verification remains pending.

Existing manual owner-only internal workflow and included free quota ($0), 15-minute maximum. No automatic triggers, new invitations, public release, paid plan or original-repository push.
