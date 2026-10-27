import { createAspStatusHandler } from '../lib/asp-status.js';
const handler = createAspStatusHandler();
export default { fetch: (request) => handler(request) };
