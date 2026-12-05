/**
 * SieMatic - Luxury German Kitchens By Clear Concepts — enquiry form backend (Google Apps Script).
 * A27, 62, Golf Course Rd, Sector 28, DLF Phase 1, Gurugram, Haryana 122002 · 098990 00075
 *
 * Setup (5 minutes, on Clear Concepts' Google account so they own the leads):
 * 1. Create a Google Sheet named "Clear Concepts leads". Extensions -> Apps Script.
 * 2. Paste this file, set NOTIFY_EMAIL below, Save.
 * 3. Deploy -> New deployment -> type "Web app".
 *      Execute as: Me    Who has access: Anyone
 * 4. Copy the web-app URL and paste it into FORM_ENDPOINT in index.html.
 * 5. Submit a test from the site; a row should appear and an email arrive.
 */
const NOTIFY_EMAIL = 'REPLACE_WITH_CLIENT_EMAIL';
const SHEET_NAME = 'Leads';
const HEADERS = ['Time', 'Name', 'Phone', 'Service', 'Message', 'Finish liked', 'Page'];

function doPost(e) {
  const p = (e && e.parameter) || {};
  const phone = String(p.phone || '').replace(/\D/g, '').slice(-10);
  if (!p.name || phone.length !== 10 || p.company) {
    return ContentService.createTextOutput('ignored');
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

  const clean = (v) => String(v || '').slice(0, 600).replace(/^[=+\-@]/, "'$&"); // block formula injection
  sheet.appendRow([
    new Date(),
    clean(p.name),
    "'" + phone,
    clean(p.service),
    clean(p.message),
    clean(p.finish),
    clean(p.page),
  ]);

  if (NOTIFY_EMAIL && NOTIFY_EMAIL !== 'REPLACE_WITH_CLIENT_EMAIL') {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: 'New enquiry (Clear Concepts): ' + clean(p.name) + ' (' + phone + ')',
      body:
        'Name: ' + p.name + '\n' +
        'Phone: ' + phone + '  ->  tel:+91' + phone + '\n' +
        'Service: ' + (p.service || '-') + '\n' +
        'Finish liked in the 3D picker: ' + (p.finish || '-') + '\n\n' +
        'Message:\n' + (p.message || '-') + '\n\n' +
        'Page: ' + (p.page || '-') + '\n' +
        'WhatsApp: https://wa.me/91' + phone,
    });
  }

  return ContentService.createTextOutput('ok');
}
