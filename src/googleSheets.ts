export type SheetName = 'rsvp' | 'wishes';

type SheetPayload = Record<string, string | number>;

// Deployed Apps Script Web App (Charuka & Dashmi RSVP + Wishes sheet).
const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbz3sfS4_chmXIsdAleThPrAxpaJCJ-ax-OTeYQGwtAk7NlGQlR4JN418m2bcE5ubHXP/exec';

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
