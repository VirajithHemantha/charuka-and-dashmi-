/**
 * Charuka & Dashmi Wedding — RSVP + Wishes → Google Sheets
 *
 * Spreadsheet: https://docs.google.com/spreadsheets/d/1WQLs_D3HgtBs4bPxMjLnRFrx0JutDA4ORqAPQvKM6NM
 *
 * Each form writes to its own tab. Tabs and header rows are created automatically
 * on the first submission (or run setupSheets() once from the editor).
 *
 * Deploy: Deploy → New deployment → Web app
 *   Execute as: Me   |   Who has access: Anyone
 * Copy the /exec URL into VITE_GOOGLE_SCRIPT_URL.
 */

const SPREADSHEET_ID = '1WQLs_D3HgtBs4bPxMjLnRFrx0JutDA4ORqAPQvKM6NM';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Timestamp', 'Guest Name', 'Attendance', 'Number of Guests', 'Invited As', 'Submitted At (ISO)'],
    row: (p) => [
      new Date(),
      clean(p.name),
      clean(p.status),
      clean(p.guests),
      clean(p.invitedAs),
      clean(p.submittedAt),
    ],
  },
  wishes: {
    name: 'Wishes',
    headers: ['Timestamp', 'Name', 'Wish / Message', 'Invited As', 'Submitted At (ISO)'],
    row: (p) => [
      new Date(),
      clean(p.name),
      clean(p.message),
      clean(p.invitedAs),
      clean(p.submittedAt),
    ],
  },
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const key = String((e && e.parameter && e.parameter.sheet) || '').toLowerCase();
    const config = SHEETS[key];
    if (!config) {
      return json({ ok: false, error: 'Invalid sheet. Use "rsvp" or "wishes".' });
    }

    const payload = JSON.parse((e && e.parameter && e.parameter.payload) || '{}');
    const sheet = getOrCreateSheet(config);
    sheet.appendRow(config.row(payload));

    return json({ ok: true, sheet: config.name });
  } catch (err) {
    return json({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json({ ok: true, service: 'charuka-dashmi-wedding', time: new Date().toISOString() });
}

/** Optional: run once from the Apps Script editor to create both tabs with headers. */
function setupSheets() {
  Object.keys(SHEETS).forEach((key) => getOrCreateSheet(SHEETS[key]));
}

function getOrCreateSheet(config) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName(config.name);
  if (!sheet) {
    sheet = ss.insertSheet(config.name);
  }
  if (sheet.getLastRow() === 0) {
    const cols = config.headers.length;
    sheet.getRange(1, 1, 1, cols).setValues([config.headers]);
    sheet
      .getRange(1, 1, 1, cols)
      .setFontWeight('bold')
      .setFontColor('#ffffff')
      .setBackground('#91763A')
      .setHorizontalAlignment('center');
    sheet.setFrozenRows(1);
    sheet.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm:ss');
    sheet.autoResizeColumns(1, cols);
  }
  return sheet;
}

function clean(value) {
  if (value === null || value === undefined) return '';
  let text = String(value).trim().slice(0, 2000);
  // Prevent spreadsheet formula injection from user input.
  if (/^[=+\-@]/.test(text)) text = "'" + text;
  return text;
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
