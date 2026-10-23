# SweepTracker private iPhone builds

This private repository is separate from the live website. Its reviewed source ZIP contains the isolated mobile target and shared React code. It excludes private keys, local environment files, dependencies, compiled output, Git history and research.

The manual unsigned simulator workflow compiles the app, checks the device script syntax and captures the native iPhone simulator screen. The manual internal-device workflow requires the separately configured Apple signing certificate/profile and the connected SweepTracker TestFlight integration. Both use Mac mini M2 and a 15-minute cap. Run only within the personal free allowance; paid subscriptions and App Preview remain disabled.

Device builds are marked TestFlight Internal Only and uploaded to Apple for processing. App Store and external beta review submissions are disabled. Internal tester assignment is manual. No automatic push trigger, email publishing, other-app changes or public release is configured.

Apple app identifier: nyc.sweeptracker.app. App Store Connect record: 6825615284.

Source ZIP SHA-256: 61101E89BD2C4EDD8776B738B3F54D484BE41AA8A1F652F290F1947816EE9299.

The native Maps endpoint and RevenueCat products/pricing are still unconfigured. Internal QA can exercise its labeled notification delivery test without granting Pro. No physical iPhone, native Maps, real purchases or background reminder behavior has been verified yet. Read mobile/README.md after extracting the source for remaining release work.

The r4 snapshot includes the non-secret Maps server helper required by the full app test suite. All 79 staged app tests pass against the installed lockfile dependencies. No application runtime behavior was changed by this packaging correction.
