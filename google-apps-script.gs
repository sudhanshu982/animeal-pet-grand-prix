/**
 * Animeal Pet Grand Prix: saves contest entries into this Google Sheet.
 *
 * SETUP (5 minutes, once):
 * 1. Create a new Google Sheet, for example "Animeal Pet Grand Prix Entries".
 * 2. In the sheet: Extensions -> Apps Script. Delete everything there, paste this whole file, click Save.
 * 3. Click Deploy -> New deployment -> gear icon -> "Web app".
 *      Execute as:      Me
 *      Who has access:  Anyone
 *    Click Deploy -> Authorize access -> choose your Google account -> Advanced -> "Go to ... (unsafe)" -> Allow.
 *    (Google shows "unsafe" for every script you write yourself. It only gives this script access to your own sheet.)
 * 4. Copy the "Web app URL" (it starts with https://script.google.com/macros/s/...).
 *    Put it in index.html where it says PASTE_GOOGLE_SCRIPT_URL_HERE.
 *
 * Entries appear in the "Entries" tab. File -> Download -> Excel/CSV to export.
 * If you edit this script later: Deploy -> Manage deployments -> pencil -> Version: New version -> Deploy (the URL stays the same).
 */

const SHEET_NAME = 'Entries';
const HEADERS = ['Time', 'Licence no', 'Full name', 'Phone', 'Email', 'Instagram',
                 'Pet name', 'Breed', 'Top speed', 'Superpower', 'Licence class', 'Car no', 'Page'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');

    // basic checks so random junk is not saved
    if (!d.email || !d.phone || !d.fullName || !d.licNo) return reply({ ok: false, error: 'missing fields' });

    const sheet = getSheet();
    sheet.appendRow([
      new Date(), clean(d.licNo), clean(d.fullName), clean(d.phone), clean(d.email), clean(d.instagram),
      clean(d.petName), clean(d.breed), clean(d.speed), clean(d.power), clean(d.licenceClass), clean(d.carNo), clean(d.page)
    ]);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Animeal Pet Grand Prix entry receiver is running ✅');
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#fff1e3');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Keep values short, and stop text like "=..." or "+91..." being read as a spreadsheet formula.
function clean(v) {
  const s = String(v == null ? '' : v).slice(0, 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
