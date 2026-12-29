/* =========================================================
   "JOIN THE TEAM" APPLICATIONS → GOOGLE SHEETS
   This script does NOT run on the website. It lives in the
   team's Google Sheet "Website - Join the team" (account
   floatforwarddtu@gmail.com), under Extensions → Apps Script,
   in the Apps Script project of the same name.

   Every time someone submits the form on join.html:
     1. a row is added to the "Applications" tab
     2. a notification email is sent to NOTIFY_EMAIL

   If you change anything here, deploy it again:
   Deploy → Manage deployments → edit (pencil)
   → Version: "New version" → Deploy.
   ========================================================= */

const SHEET_NAME = 'Applications';
const NOTIFY_EMAIL = 'floatforwarddtu@gmail.com';   // empty ('') = no email

const HEADERS = ['Date', 'Name', 'Email', 'Study programme', 'Year of study',
                 'Departments', 'About them', 'Consent', 'Contacted'];

const DEPARTMENTS = [['operations', 'Operations'], ['mechanical', 'Mechanical'],
                     ['autonomous', 'Autonomous'], ['electrical', 'Electrical'],
                     ['not-sure', 'Not sure yet']];

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Honeypot field: only bots fill it in. Reply "ok" and store nothing.
  if (p['bot-field']) return reply({ ok: true });
  if (!p.name || !p.email) return reply({ ok: false, error: 'missing-fields' });

  const departments = DEPARTMENTS.filter(d => p[d[0]]).map(d => d[1]).join(', ');
  const row = [new Date(), clean(p.name), clean(p.email), clean(p.programme), clean(p.year),
               departments, clean(p.about), p.consent ? 'Yes' : 'No', ''];

  // Keep two simultaneous submissions from overwriting each other
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  if (NOTIFY_EMAIL) {
    try {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: 'New application to join: ' + row[1],
        replyTo: isEmail(row[2]) ? row[2] : NOTIFY_EMAIL,
        body: 'New application from dtufloatforward.dk/join.html\n\n' +
              'Name: ' + row[1] + '\n' +
              'Email: ' + row[2] + '\n' +
              'Study programme: ' + row[3] + '\n' +
              'Year of study: ' + row[4] + '\n' +
              'Departments: ' + row[5] + '\n\n' +
              'About them:\n' + row[6] + '\n\n' +
              'All applications: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
      });
    } catch (err) {
      // If the email fails, the row is already saved: the application is not lost
      console.error(err);
    }
  }

  return reply({ ok: true });
}

// Trims very long texts and stops text starting with = + - @
// from being read as a formula in the sheet
function clean(value) {
  const text = String(value || '').trim().slice(0, 3000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function reply(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
