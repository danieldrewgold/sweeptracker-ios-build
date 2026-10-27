# SweepTracker private iPhone builds

This private repository is separate from the live website. The reviewed r6 source ZIP excludes private keys, local environments, Git history, research, dependencies and compiled output. Source SHA-256: B3472ED22C35137A825F3B49D9E82725BD4493F6E91626FB239A7D7C6E9CFCC4.

Daniel installed TestFlight 1.0 (2), whose binary had no Maps endpoint. The replacement supplies validated native HTTPS authorization, an explicit missing-configuration screen and a required-Maps build guard. The isolated maps-service folder is the Vercel project root. Its six files contain no app ZIP or analytics. No private key enters a build variable or app binary.

On October 26 Daniel saved the verified Maps key himself. Production service deployment FpymPbPucREaH8gdrZciixGF6ZTs is Ready. Public signatures match the working local preview; Apple's actual MapKit bootstrap returns 200 for the exact capacitor://localhost origin. The service issues MapKit-JS-only five-minute tokens and rejects browser-origin requests. Its published edge rule allows 30 requests/minute/IP. This verifies authorization, not physical iPhone rendering or GPS. See mobile/docs/native-maps-setup-2026-10-23.md after extraction.

Both manual workflows use the public service URL. Mac mini M2 has a 15-minute cap and included free quota only ($0). Codemagic shows 11/500 free minutes used, no paid subscription and no prior transactions. No automatic build trigger, email publishing, public App Store release or external beta review is configured. Device export is TestFlight Internal Only, with upload for Apple processing and manual assignment to the owner-only Daniel QA group.

Bundle identifier: nyc.sweeptracker.app. App Store record: 6825615284. Billing remains unconfigured. Internal QA retains the explicitly labeled notification test without granting Pro. All 79 app tests and 33 native tests pass. Actual phone Maps/GPS/gestures and notification behavior remain device checks. The existing website repository, analytics and sweepData.json remain unchanged and unpushed.
