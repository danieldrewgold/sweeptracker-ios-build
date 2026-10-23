import { createNativeMapsHandler } from '../lib/mapkit-token.js';
const handler = createNativeMapsHandler(process.env);
export default { fetch: (request) => handler(request) };
