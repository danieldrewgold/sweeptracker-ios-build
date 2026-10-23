# Separate native Maps service

Prepare with `node mobile/scripts/prepare-maps-service.mjs /absolute/new/directory` from the project root. Only the generated directory goes into a new, separate Vercel project. Do not link or deploy the website project or its root folder.

The generated service contains one API, its compiled signing helper and a static status page. It includes no app ZIP, React bundle, analytics, research, environment files, credential files, or package dependencies. `api/mapkit-token.js` exports Vercel's Web-standard fetch handler. The only public configuration copied to the iPhone build is its HTTPS URL in `VITE_NATIVE_MAPKIT_TOKEN_URL`.

Server-only names: `MAPKIT_NATIVE_ENABLED`, `APPLE_TEAM_ID`, `MAPKIT_KEY_ID`, `MAPKIT_PRIVATE_KEY`. Daniel supplies the existing Maps-only key through the hosting provider's secret controls after reviewing this separate deployment. Never use the App Store Connect App Manager key. Never put credentials in VITE variables, source, chat, or logs.

Keep the new service disabled and without a private key until its project, plan, protection and rate limit are reviewed. Configure a fixed-window WAF rule for `/api/mapkit-token`, at most 30 requests per minute per IP, returning 429. The handler additionally permits at most 60 requests per minute per process; that counter is not a shared rate limit. It rejects browser Origin/Sec-Fetch headers and requires the native client header, which is a request filter rather than client authentication. No GPS, addresses, car profile, cookies, or custom telemetry are sent by the token client.

Tokens use ES256, scope `mapkit_js`, the packaged WebView's `localhost` host and a five-minute expiry. The private key stays server-side. Apple documents an origin claim as required for this scope. Native WebView authorization and map rendering still need live confirmation before an updated TestFlight build is announced as connected. A passing signer unit test alone is not that confirmation.

Use included free resources only, with the standing $0 spending limit. Do not accept a paid plan, priced add-on, new terms or expanded repository access without the corresponding user approval. Confirm hosting suitability again before commercial launch. Public native access may require a reviewed production access setting in the new project; do not alter the website's protection.

Official references: [Node.js functions](https://vercel.com/docs/functions/runtimes/node-js), [rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting), [Maps token claims](https://developer.apple.com/documentation/applemapsserverapi/creating-and-using-tokens-with-maps-server-api).
