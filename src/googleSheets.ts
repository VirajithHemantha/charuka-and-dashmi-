export type SheetName = 'rsvp';

type SheetPayload = Record<string, string | number>;

// Deployed Apps Script Web App (Charuka & Dashmi RSVP sheet).
const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwGBam8Sgc9bMuki3wzRVgvGjehaIV6wnEwJkQY7PYKsYrLB3lVtbGMlzwoMmxs7q1i/exec';

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('Missing GOOGLE_SCRIPT_URL');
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
