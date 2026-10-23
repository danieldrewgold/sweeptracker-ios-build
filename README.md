# SweepTracker private iPhone builds

This private repository is separate from the live website. The reviewed source ZIP excludes private keys, local environments, Git history, research, dependencies and compiled output. Source SHA-256: 567D75386B27D41A1BF9D77AA9B0723F6978E5703AD560DE4A5EC6349553B23F.

Daniel installed internal TestFlight version 1.0 (2) and reported Maps Retry. That binary had no Maps endpoint. This r5 source adds validated native HTTPS authorization, an explicit missing-configuration screen and a required-Maps device-build guard. Both manual workflows use only the public URL of the separate Maps service. No private key enters a build variable or app binary.

The isolated maps-service folder is the Vercel project root. Its six files contain no app ZIP or analytics. The service is deployed disabled, without an Apple key, with a published 30/minute/IP edge rule. Owner hosting/key review and key entry remain pending. Do not run another build until service activation and sanitized endpoint checks pass. Actual native MapKit rendering and GPS still need verification; do not claim that this source alone fixes device authorization.

The manual workflows use Mac mini M2 with a 15-minute cap and included free quota only ($0). No automatic build trigger, paid subscription, email publishing or public release is configured. The device workflow exports TestFlight Internal Only and uploads only for Apple processing; public App Store and external beta review submissions are disabled. The Daniel QA internal group uses manual build assignment.

Bundle identifier: nyc.sweeptracker.app. App Store record: 6825615284. Billing remains unconfigured. Internal QA retains the explicitly labeled notification test without granting Pro. Read mobile/README.md and mobile/docs/native-maps-setup-2026-10-23.md after extraction. Existing website repository, analytics and sweepData.json remain unchanged and unpushed.
