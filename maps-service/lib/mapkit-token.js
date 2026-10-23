import { createPrivateKey, sign } from 'node:crypto';
const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
const reply = (status, value) => new Response(JSON.stringify(value), { status, headers });
const unavailable = (setting) => reply(503, {
    error: 'Native Maps authorization is unavailable',
    // Identify only the configuration field. Never include its value or crypto errors.
    ...(setting ? { setting } : {}),
});
/** Separate native service. Not mounted by or deployed with the website. */
export function createNativeMapsHandler(env, now = () => Date.now()) {
    let configuration = null;
    let cached = null;
    let bucket = -1, reads = 0;
    return (request) => {
        if (request.method !== 'GET')
            return reply(405, { error: 'Method not allowed' });
        // This is a public Maps token service, not an authentication boundary. Native
        // NSURLSession requests have no browser Origin or Sec-Fetch headers. Deploy
        // behind an edge rate limit; this process-local budget is additional only.
        if (request.headers.get('x-sweeptracker-app') !== 'mapkit-native' || request.headers.has('origin') || request.headers.has('sec-fetch-site'))
            return reply(403, { error: 'Request not allowed' });
        if (env.MAPKIT_NATIVE_ENABLED?.trim() !== 'true')
            return reply(503, { error: 'Native Maps service is not configured' });
        const minute = Math.floor(now() / 60000);
        if (minute !== bucket) {
            bucket = minute;
            reads = 0;
        }
        if (++reads > 60)
            return reply(429, { error: 'Try again shortly' });
        try {
            if (!configuration) {
                const team = env.APPLE_TEAM_ID?.trim() ?? '', id = env.MAPKIT_KEY_ID?.trim() ?? '';
                if (!/^[A-Z0-9]{10}$/.test(team))
                    return unavailable('APPLE_TEAM_ID');
                if (!/^[A-Z0-9]{10}$/.test(id))
                    return unavailable('MAPKIT_KEY_ID');
                let key;
                try {
                    key = createPrivateKey((env.MAPKIT_PRIVATE_KEY ?? '').replace(/\\r\\n/g, '\n').replace(/\\n/g, '\n').trim());
                }
                catch {
                    return unavailable('MAPKIT_PRIVATE_KEY');
                }
                if (key.asymmetricKeyType !== 'ec' || key.asymmetricKeyDetails?.namedCurve !== 'prime256v1')
                    return unavailable('MAPKIT_PRIVATE_KEY');
                configuration = { key, team, id };
            }
            const seconds = Math.floor(now() / 1000);
            if (cached && cached.expiresAt > seconds + 60)
                return reply(200, cached);
            const expiresAt = seconds + 300;
            const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
            // Apple requires an origin for mapkit_js tokens. The packaged WKWebView
            // uses capacitor://localhost; pin its exact serialized request origin.
            // Confirm Apple's authorization from that WebView before distributing.
            const unsigned = `${encode({ alg: 'ES256', kid: configuration.id, typ: 'JWT' })}.${encode({ iss: configuration.team, iat: seconds, exp: expiresAt, scope: 'mapkit_js', origin: 'capacitor://localhost' })}`;
            const signature = sign('sha256', Buffer.from(unsigned), { key: configuration.key, dsaEncoding: 'ieee-p1363' }).toString('base64url');
            cached = { token: `${unsigned}.${signature}`, expiresAt };
            return reply(200, cached);
        }
        catch {
            return unavailable();
        }
    };
}
