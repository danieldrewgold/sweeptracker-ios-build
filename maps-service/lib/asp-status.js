const DOT_PAGE = 'https://www.nyc.gov/html/dot/html/motorist/alternate-side-parking.shtml';
const LIVE_SOURCE = 'https://portal.311.nyc.gov/';
const ANNUAL_TTL = 24 * 3600000;
const RETRY_MS = 15 * 60000;
const nyDate = (now) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
function validDate(date) { return /^20\d\d-\d\d-\d\d$/.test(date) && Number.isFinite(Date.parse(`${date}T12:00:00Z`)) && new Date(`${date}T12:00:00Z`).toISOString().slice(0, 10) === date; }
function nextDate(date) { const value = new Date(`${date}T12:00:00Z`); value.setUTCDate(value.getUTCDate() + 1); return value.toISOString().slice(0, 10); }
function dateValue(line) {
    // DOT's All Saints' Day event is encoded as Eastern midnight, not VALUE=DATE.
    const match = /^DT(?:START|END);VALUE=DATE:(20\d{6})$/.exec(line ?? '') ?? /^DT(?:START|END);TZID=(?:"Eastern Standard Time"|Eastern Standard Time):(20\d{6})T000000$/.exec(line ?? '');
    const date = match ? `${match[1].slice(0, 4)}-${match[1].slice(4, 6)}-${match[1].slice(6, 8)}` : '';
    if (!validDate(date))
        throw new Error('Unsupported calendar date');
    return date;
}
const unescape = (value) => value.replace(/\\[nN]/g, ' ').replace(/\\([,;\\])/g, '$1').replace(/\s+/g, ' ').trim();
/** Strictly accepts the official all-day DOT feed; no recurring-rule or timezone guesses. */
export function parseDotAspCalendar(input, year, retrieved) {
    if (input.length > 500000 || !input.startsWith('BEGIN:VCALENDAR') || !input.includes('END:VCALENDAR') || !validDate(retrieved))
        throw new Error('Invalid DOT calendar');
    const unfolded = input.replace(/\r?\n[ \t]/g, '');
    const events = [...unfolded.matchAll(/BEGIN:VEVENT\r?\n([\s\S]*?)\r?\nEND:VEVENT/g)];
    if (!events.length || events.length > 120)
        throw new Error('Invalid DOT events');
    const dates = new Map();
    for (const event of events) {
        const lines = event[1].split(/\r?\n/);
        const summary = unescape(lines.find(line => /^SUMMARY(?:;[^:]*)?:/.test(line))?.replace(/^[^:]*:/, '') ?? '');
        const description = unescape(lines.find(line => /^DESCRIPTION(?:;[^:]*)?:/.test(line))?.replace(/^[^:]*:/, '') ?? '');
        if (!/alternate side parking suspended/i.test(`${summary} ${description}`))
            throw new Error('Unrecognized DOT event');
        if (lines.some(line => /^RRULE[:;]/.test(line)))
            throw new Error('Recurring calendar is unsupported');
        // DOT uses a generic SUMMARY and a folded DESCRIPTION containing the actual holiday.
        const reason = /^Alternate Side Parking suspended for (.+?)\. Parking meters\b/i.exec(description)?.[1]
            ?? (/^Alternate Side Parking Suspended$/i.test(summary) ? null : summary);
        if (!reason || reason.length > 240 || /[<>]/.test(reason) || Array.from(reason).some(char => char.charCodeAt(0) < 32))
            throw new Error('Unrecognized holiday reason');
        const start = dateValue(lines.find(line => /^DTSTART[:;]/.test(line))), ending = lines.find(line => /^DTEND[:;]/.test(line));
        const end = ending ? dateValue(ending) : nextDate(start);
        const span = (Date.parse(`${end}T12:00:00Z`) - Date.parse(`${start}T12:00:00Z`)) / 86400000;
        if (span < 1 || span > 7 || !Number.isInteger(span))
            throw new Error('Invalid holiday span');
        for (let date = start; date < end; date = nextDate(date)) {
            if (!date.startsWith(`${year}-`))
                throw new Error('Wrong calendar year');
            const reasons = dates.get(date) ?? new Set();
            reasons.add(reason);
            dates.set(date, reasons);
        }
    }
    if (dates.size < 1 || dates.size > 120)
        throw new Error('Invalid holiday dates');
    return { year, source: `https://www.nyc.gov/html/dot/downloads/misc/${year}-alternate-side.ics`, retrieved, suspensions: [...dates].sort(([a], [b]) => a.localeCompare(b)).map(([date, reasons]) => ({ date, reason: [...reasons].join(' / ') })) };
}
export function discoverDotCalendars(html, currentYear) {
    const urls = new Set();
    for (const match of html.matchAll(/\bhref\s*=\s*["']([^"']+)["']/gi)) {
        try {
            const url = new URL(match[1].replace(/&amp;/g, '&'), DOT_PAGE);
            const year = /^\/html\/dot\/downloads\/misc\/(20\d\d)-alternate-side\.ics$/.exec(url.pathname)?.[1];
            if (url.origin === 'https://www.nyc.gov' && !url.search && !url.hash && year && [currentYear, currentYear + 1].includes(Number(year)))
                urls.add(url.href);
        }
        catch { /* Ignore unrelated malformed links. */ }
    }
    return [...urls].sort();
}
/** No NYC311 key is consumed until its current calendar/status contract is verified.
 * Future adapter configuration name: NYC311_API_KEY. It must remain server-only.
 * This route does not change or read the existing Maps signing configuration.
 */
export function createAspStatusHandler(fetcher = fetch, now = () => Date.now()) {
    let calendars = [], refreshedAt = 0, attemptedAt = -Infinity, inflight = null, failed = false;
    const read = async (url, max) => {
        const response = await fetcher(url, { headers: { Accept: url.endsWith('.ics') ? 'text/calendar, application/octet-stream;q=0.9' : 'text/html' }, redirect: 'error', signal: AbortSignal.timeout(8000) });
        if (!response.ok)
            throw new Error('NYC source unavailable');
        const body = await response.text();
        if (body.length > max)
            throw new Error('NYC response too large');
        return body;
    };
    const refresh = () => {
        if (inflight)
            return inflight;
        attemptedAt = now();
        const operation = (async () => {
            try {
                const date = nyDate(now()), year = Number(date.slice(0, 4)), page = await read(DOT_PAGE, 1000000), links = discoverDotCalendars(page, year);
                if (!links.length)
                    throw new Error('Current DOT calendar unpublished');
                const results = await Promise.allSettled(links.map(async (source) => parseDotAspCalendar(await read(source, 500000), Number(/(20\d\d)-alternate-side/.exec(source)[1]), date)));
                const succeeded = results.flatMap(result => result.status === 'fulfilled' ? [result.value] : []);
                if (!succeeded.length)
                    throw new Error('DOT calendar unavailable');
                const merged = new Map(calendars.map(item => [item.year, item]));
                for (const calendar of succeeded)
                    merged.set(calendar.year, calendar);
                calendars = [...merged.values()].filter(item => item.year >= year - 1 && item.year <= year + 1).sort((a, b) => a.year - b.year);
                refreshedAt = now();
                failed = results.some(result => result.status === 'rejected') || !succeeded.some(item => item.year === year);
            }
            catch {
                failed = true;
            }
        })();
        inflight = operation;
        void operation.finally(() => { if (inflight === operation)
            inflight = null; });
        return operation;
    };
    return async (request) => {
        const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'public, max-age=60, s-maxage=900, stale-while-revalidate=60' };
        if (request.method === 'OPTIONS')
            return new Response(null, { status: 204, headers });
        if (request.method !== 'GET')
            return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: { ...headers, 'Cache-Control': 'no-store', Allow: 'GET, OPTIONS' } });
        const currentYear = Number(nyDate(now()).slice(0, 4));
        if ((now() - refreshedAt >= ANNUAL_TTL || !calendars.some(item => item.year === currentYear)) && now() - attemptedAt >= RETRY_MS)
            await refresh();
        const body = { schemaVersion: 1, checkedAt: Math.floor(now()), annual: calendars, live: { configured: false, state: 'unavailable', checkedAt: null, source: LIVE_SOURCE, message: 'Live emergency updates are not connected yet.', days: [] }, annualWarning: failed ? 'The latest annual calendar could not be verified. Previously checked dates are retained.' : null };
        return new Response(JSON.stringify(body), { status: 200, headers });
    };
}
