export type SheetName = 'rsvp' | 'wishes';

type SheetPayload = Record<string, string | number>;

// Paste your deployed Apps Script Web App URL (ending in /exec) into VITE_GOOGLE_SCRIPT_URL
// (in .env locally, and in Vercel → Project → Settings → Environment Variables).
// The fallback below is used if the env variable is not set.
const FALLBACK_SCRIPT_URL = '';

const GOOGLE_SCRIPT_URL: string =
  (import.meta.env.VITE_GOOGLE_SCRIPT_URL as string | undefined)?.trim() || FALLBACK_SCRIPT_URL;

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Missing VITE_GOOGLE_SCRIPT_URL');
  }

  const body = new URLSearchParams();
  body.append('sheet', sheet);
  body.append('payload', JSON.stringify(payload));

  // Apps Script web apps don't send CORS headers; no-cors still delivers the request
  // (the response is just opaque to the browser).
  await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
    },
    body: body.toString(),
  });
}
