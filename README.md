# SweepTracker private iPhone builds

Based on delivered TestFlight 1.0 (45), source SHA256 34441164abbc81f1fff6fef391a2711a274bf09453152fcccc1908ba3ee00613. Owner requested a small visible legend instead of the floating Map key button.

Only AppleMapScreen.tsx and mapOverview.css change app behavior: remove the button and unused popup; add a non-interactive 19px color strip above the details panel. Keep the full existing color explanations in More. On very short landscape views the strip yields to map controls; the full legend remains accessible. No Maps authorization, map colors, selection, geometry/data, timing, reminder, subscription, analytics or website change. Existing private internal TestFlight workflow and one-phone service admission remain unchanged.

Source SHA256: 910de2180857bff5026164d5e9571d71046911a7fed0f55e39e8e69265671766
