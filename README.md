# Charuka & Dashmi — Wedding Invitation

**Wednesday, 20th January 2027 · Magnolia Hall, Sawingir Hills Hotel, Thalagala, Gonapola**

All wedding details (names, parents, date, schedule, venue, RSVP contacts) live in
[`src/weddingConfig.ts`](src/weddingConfig.ts).

## Pages

- `/` — the invitation
- `/{guestName}` — personalized invitation ("We cordially invite Mr. Sanjaya to celebrate our special day with us.")
- `/admin` — generate personalized links and WhatsApp messages

## Google Sheets (RSVP + Wishes)

Spreadsheet: https://docs.google.com/spreadsheets/d/1WQLs_D3HgtBs4bPxMjLnRFrx0JutDA4ORqAPQvKM6NM

The script creates two tabs with styled headers automatically:

| Tab      | Columns                                                                       |
| -------- | ----------------------------------------------------------------------------- |
| `RSVP`   | Timestamp, Guest Name, Attendance, Number of Guests, Invited As, Submitted At |
| `Wishes` | Timestamp, Name, Wish / Message, Invited As, Submitted At                     |

Wishes are only stored in the sheet; they are not shown on the invitation.

### Setup

1. Open the spreadsheet → **Extensions → Apps Script**.
2. Replace the contents of `Code.gs` with [`google-apps-script/code.gs`](google-apps-script/code.gs) and save.
3. (Optional) Run `setupSheets` once to create both tabs immediately.
4. **Deploy → New deployment → Web app** — Execute as: **Me**, Who has access: **Anyone**.
5. Copy the `/exec` URL and set it as `VITE_GOOGLE_SCRIPT_URL` in `.env` and in Vercel environment variables.
6. Redeploy / restart the dev server.

## Development

```bash
npm install
npm run dev
```
