/**
 * SPARK CLEAN — Lead intake backend
 * -----------------------------------------------------------
 * This script receives quote-form submissions from the website
 * (index.html) and appends each one as a new row in your Google
 * Sheet. It also, optionally, emails you a notification.
 *
 * SETUP (see README.md for the full walkthrough):
 * 1. Open your Google Sheet.
 * 2. Extensions > Apps Script.
 * 3. Delete any starter code, paste this whole file in.
 * 4. Update SHEET_NAME below if your tab isn't called "Leads".
 * 5. Deploy > New deployment > type: Web app.
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 6. Copy the deployment URL into SPARK_CLEAN_CONFIG.APPS_SCRIPT_URL
 *    inside index.html.
 * -----------------------------------------------------------
 */

const SHEET_NAME = "Leads";              // Tab name in your spreadsheet
const NOTIFY_EMAIL = "sparkcleanservices.sa@gmail.com";
const SEND_EMAIL_NOTIFICATIONS = true;   // set to false to turn off email alerts

const HEADERS = [
  "Date", "Name", "Phone", "Email", "Area", "Property Type",
  "Size", "Condition", "Services", "Frequency Type", "Frequency",
  "Preferred Date", "Water Available", "Power Available", "Notes", "Status"
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    // Basic server-side sanity check — reject empty/spam submissions.
    if (!data.fullName || !data.mobile) {
      return jsonResponse_({ ok: false, error: "Missing required fields." });
    }

    const sheet = getOrCreateSheet_();
    sheet.appendRow([
      new Date(),
      data.fullName || "",
      data.mobile || "",
      data.email || "",
      data.area || "",
      data.propertyType || "",
      data.propertySize || "",
      data.condition || "",
      data.services || "",
      data.frequencyType || "",
      data.frequency || "",
      data.preferredDate || "",
      data.waterAvailable || "",
      data.powerAvailable || "",
      data.notes || "",
      "New"
    ]);

    if (SEND_EMAIL_NOTIFICATIONS) {
      sendNotificationEmail_(data);
    }

    return jsonResponse_({ ok: true });

  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message });
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput("Spark Clean lead endpoint is live.")
    .setMimeType(ContentService.MimeType.TEXT);
}

function sendNotificationEmail_(data) {
  const subject = "New Spark Clean lead: " + data.fullName + " (" + data.area + ")";
  const body =
    "New quote request received:\n\n" +
    "Name: " + data.fullName + "\n" +
    "Mobile: " + data.mobile + "\n" +
    "Email: " + (data.email || "-") + "\n" +
    "Area: " + data.area + "\n" +
    "Property: " + data.propertySize + " " + data.propertyType + "\n" +
    "Condition: " + data.condition + "\n" +
    "Services: " + data.services + "\n" +
    "Frequency: " + data.frequencyType + (data.frequency ? " (" + data.frequency + ")" : "") + "\n" +
    "Preferred date: " + (data.preferredDate || "-") + "\n" +
    "Water available on-site: " + (data.waterAvailable || "-") + "\n" +
    "Electricity available on-site: " + (data.powerAvailable || "-") + "\n" +
    "Notes: " + (data.notes || "-") + "\n\n" +
    "Open your Sheet to update Status once you've been in touch.";

  MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
