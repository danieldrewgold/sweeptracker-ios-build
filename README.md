# SweepTracker private iPhone build snapshot

This repository is separate from the live SweepTracker website. It contains a reviewed source-only ZIP and a manual Codemagic workflow for the first unsigned iPhone simulator compilation. No production deployment, signing, purchase credentials, paid runner, email publishing or automatic push trigger is configured.

Daniel approved this private GitHub/Codemagic build on October 21, 2026, with a $0 spending limit. Run only on the personal free M2 quota, with at least 15 included minutes remaining and no paid service enabled. The workflow has a 15-minute cap.

The ZIP excludes local environment files, private Apple keys, dependencies, compiled output, Git history and research. It contains the mobile target and shared React source needed to rebuild it. Review `mobile/README.md` after extracting the ZIP for tested behavior and open release gates.

This build produces an **unsigned simulator app**, not an installable device IPA or App Store release. Apple signing, production Maps authorization, RevenueCat products/prices/seven-day offer and real-device notification/purchase checks remain separate steps. Native delivery and purchases have SDK-mocked tests; they have not yet been verified on an iPhone.
