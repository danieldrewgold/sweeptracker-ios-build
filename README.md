# SweepTracker private iPhone builds

This private repository is separate from the live website. Its reviewed source ZIP contains the isolated mobile target and shared React code. It excludes private keys, local environment files, dependencies, compiled output, Git history and research.

The manual unsigned simulator workflow compiles the app, checks the device script syntax and captures the native iPhone simulator screen. The manual internal-device workflow requires the separately configured Apple signing certificate/profile and the connected SweepTracker TestFlight integration. Both use Mac mini M2 and a 15-minute cap. Run only within the personal free allowance; paid subscriptions and App Preview remain disabled.

Device builds are marked TestFlight Internal Only and uploaded to Apple for processing. App Store and external beta review submissions are disabled. Internal tester assignment is manual. No automatic push trigger, email publishing, other-app changes or public release is configured.

Apple app identifier: nyc.sweeptracker.app. App Store Connect record: 6825615284.

Source ZIP SHA-256: 8AF2F3A45A9C29B52695448467AD390B8F801730C4C0786550DB07298BB737BE.

The native Maps endpoint and RevenueCat products/pricing are still unconfigured. Internal QA can exercise its labeled notification delivery test without granting Pro. No physical iPhone, native Maps, real purchases or background reminder behavior has been verified yet. Read mobile/README.md after extracting the source for remaining release work.
