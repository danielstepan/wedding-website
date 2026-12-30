const meals = new Map([
  ['svickova', 'Svíčková'],
  ['chicken', 'Chicken'],
  ['vegan', 'Vegan — bulgur, quinoa and falafel']
]);

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

// Only advertise form capabilities. Never read or return spreadsheet data.
function doGet() {
  return json_({meals: Array.from(meals.keys()), emailRequired: true});
}

// Run setup once from the Apps Script editor. Keep the created spreadsheet private.
function setup() {
  const config = PropertiesService.getScriptProperties();
  if (config.getProperty('sheetId')) return;
  const book = SpreadsheetApp.create('Samantha & Daniel — Wedding RSVPs');
  book.setSpreadsheetTimeZone('Europe/Prague');
  const sheet = book.getSheets()[0].setName('RSVP');
  const headers = [
    'Submitted', 'Full name', 'Attending', 'Party contact', 'Accompanying guests',
    'Meal', 'Dairy-free', 'Gluten-free', 'Restrictions and allergies',
    'Hotel interest (party)', 'Language', 'Response ID', 'Email'
  ];
  sheet.getRange(1, 1, 1, headers.length).setValues([headers])
    .setBackground('#672D38').setFontColor('#FFF9E9').setFontWeight('bold');
  sheet.setFrozenRows(1);
  sheet.setColumnWidths(1, headers.length, 165);
  sheet.setColumnWidth(9, 320);
  sheet.setColumnWidth(12, 300);
  sheet.getRange('A2:A').setNumberFormat('yyyy-mm-dd hh:mm');
  config.setProperty('sheetId', book.getId());
}

function cell_(value, limit, required) {
  if (typeof value !== 'string' || value.length > limit || (required && !value.trim())) {
    throw new Error('Invalid text');
  }
  const text = value.trim();
  // Keep free text literal in Sheets and in spreadsheet exports.
  return /^[=+@-]/.test(text) ? "'" + text : text;
}

function answer_(value) {
  if (typeof value !== 'boolean') throw new Error('Answer required');
  return value ? 'Yes' : 'No';
}

function rows_(data) {
  if (typeof data.id !== 'string' || !/^[a-f0-9-]{36}$/.test(data.id) ||
      !['cs', 'es', 'en'].includes(data.language) || data.website !== '') {
    throw new Error('Invalid request');
  }
  const timestamp = new Date();
  const attending = answer_(data.attending);
  const primary = cell_(data.name, 150, true);
  const email = cell_(data.email, 254, true);
  if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) throw new Error('Invalid email');
  if (!data.attending) {
    return [[timestamp, primary, attending, primary, 0, '', '', '', '', '', data.language, data.id, email]];
  }
  if (!Array.isArray(data.guests) || !data.guests.length || data.guests[0].name !== data.name) {
    throw new Error('Invalid party');
  }
  return data.guests.map((guest, index) => {
    if (!meals.has(guest.meal)) throw new Error('Invalid meal');
    return [timestamp, cell_(guest.name, 150, true), attending, primary,
      index === 0 ? data.guests.length - 1 : '', meals.get(guest.meal),
      answer_(guest.dairyFree), answer_(guest.glutenFree), cell_(guest.notes, 1000, false),
      index === 0 ? answer_(data.hotel) : '', data.language, data.id, index === 0 ? email : ''];
  });
}

function doPost(event) {
  const lock = LockService.getScriptLock();
  let ok = false;
  try {
    if (event.postData.length > 65536) throw new Error('Request too large');
    const data = JSON.parse(event.postData.contents);
    if (!data.email) return json_({ok: false, emailRequired: true});
    const rows = rows_(data);
    lock.waitLock(10000);
    const id = PropertiesService.getScriptProperties().getProperty('sheetId');
    const sheet = SpreadsheetApp.openById(id).getSheetByName('RSVP');
    // Upgrade existing sheets without moving response IDs or overwriting custom columns.
    const header = sheet.getRange('M1');
    if (header.isBlank()) {
      header.setValue('Email').setBackground('#672D38').setFontColor('#FFF9E9').setFontWeight('bold');
      sheet.setColumnWidth(13, 260);
    } else if (header.getValue() !== 'Email') {
      throw new Error('Column M is in use');
    }
    const last = sheet.getLastRow();
    // A retry after a lost response must not add the same party twice.
    if (!sheet.getRange(1, 12, last, 1).createTextFinder(data.id).matchEntireCell(true).findNext()) {
      sheet.getRange(last + 1, 1, rows.length, rows[0].length).setValues(rows);
      SpreadsheetApp.flush();
    }
    ok = true;
  } catch {
    // Don't log names, dietary information or the private spreadsheet ID.
    ok = false;
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
  return json_({ok});
}
