/* =====================================================================
   Code.gs  -  BACKEND of the website (Google Apps Script)

   What it does for every form sent from the website:
     1. Saves the data as a new row in YOUR Google Sheet
        (tab "Members"  = Join Us form,  tab "Messages" = Contact form)
     2. Saves the Easypaisa payment screenshot in your Google Drive
        (folder "SAW Payment Screenshots") and writes its link in the row
     3. Sends an email to the society Gmail (with the screenshot attached)

   SETUP (one time) -------------------------------------------------
   1. Log in to the society Gmail (sawuaf123@gmail.com) and create a new Google Sheet.
   2. In the sheet:  Extensions > Apps Script.  Delete the old code, paste this whole file, Save.
   3. In the top bar choose the function  setup  and press Run.
      Google asks for permission (Sheets, Drive, Gmail): Allow.
      ("Google hasn't verified this app" > Advanced > Go to project > Allow)
   4. Deploy > New deployment > type: Web app
        Execute as: Me        Who has access: Anyone
      Press Deploy and copy the Web app URL.
   5. Open the website file  data.js  and paste the URL in  SCRIPT_URL.
   6. Test: open the URL in a browser, it must say "SAW backend is running".
      Then fill the form on the website once and check the sheet, Drive and your email.

   IF YOU CHANGE THIS FILE LATER:
      Deploy > Manage deployments > pencil icon > Version: New version > Deploy.
   ===================================================================== */


// ----- SETTINGS (change here) -----
const NOTIFY_EMAIL = "sawuaf123@gmail.com";   // who gets an email for every form
const FOLDER_NAME = "SAW Payment Screenshots"; // Drive folder for the screenshots

// Columns of the two sheet tabs (the order here = the order in the sheet)
const MEMBER_COLUMNS = ["Date", "Name", "Reg No / CNIC", "Department", "Semester", "WhatsApp", "Plan", "Transaction ID", "Screenshot", "Message", "Status"];
const MESSAGE_COLUMNS = ["Date", "Name", "Reg No / CNIC", "Department", "Semester", "WhatsApp", "Message"];


// ----- 1. The website sends its form here -----
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    if (data.website) return reply("ignored"); // spam trap: only bots fill it

    if (data.type === "membership") saveMembership(data);
    else saveMessage(data);

    return reply("ok");
  } catch (error) {
    // Something failed: tell the admin by email so no form is lost silently
    tellAdminAboutError(error, e);
    return reply("error");
  }
}

// Opening the Web app URL in a browser is only a check
function doGet() {
  return reply("SAW backend is running");
}


// ----- 2. Join Us form (membership + payment screenshot) -----
function saveMembership(d) {
  const needed = ["name", "regno", "department", "semester", "whatsapp", "plan", "screenshot"];
  needed.forEach((field) => {
    if (!d[field]) throw new Error("Missing field: " + field);
  });

  const shot = saveScreenshot(d);

  addRow("Members", MEMBER_COLUMNS, [
    now(), d.name, d.regno, d.department, d.semester, d.whatsapp,
    d.plan, d.transactionId || "", shot.url, d.message || "", "Pending",
  ]);

  sendEmail("New MEMBERSHIP request: " + d.name, [
    ["Name", d.name], ["Reg No / CNIC", d.regno], ["Department", d.department],
    ["Semester", d.semester], ["WhatsApp", d.whatsapp], ["Plan", d.plan],
    ["Transaction ID", d.transactionId || "-"], ["Message", d.message || "-"],
    ["Screenshot in Drive", shot.url],
  ], shot.blob);
}

// ----- 3. Contact form (message) -----
function saveMessage(d) {
  const needed = ["name", "regno", "department", "semester", "whatsapp", "message"];
  needed.forEach((field) => {
    if (!d[field]) throw new Error("Missing field: " + field);
  });

  addRow("Messages", MESSAGE_COLUMNS, [
    now(), d.name, d.regno, d.department, d.semester, d.whatsapp, d.message,
  ]);

  sendEmail("New MESSAGE from " + d.name, [
    ["Name", d.name], ["Reg No / CNIC", d.regno], ["Department", d.department],
    ["Semester", d.semester], ["WhatsApp", d.whatsapp], ["Message", d.message],
  ], null);
}


// ----- 4. Helpers -----

// Adds one row at the end of a tab (creates the tab with its header if missing)
function addRow(tabName, columns, values) {
  const lock = LockService.getScriptLock(); // two people at once cannot mix rows
  lock.waitLock(20000);
  try {
    const tab = getTab(tabName, columns);
    const row = tab.getLastRow() + 1;
    const cells = tab.getRange(row, 1, 1, values.length);
    cells.setNumberFormat("@");                       // keep everything as text (zeros of phone numbers stay)
    cells.setValues([values.map((v) => String(v).slice(0, 2000))]);
  } finally {
    lock.releaseLock();
  }
}

function getTab(tabName, columns) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let tab = book.getSheetByName(tabName);
  if (!tab) {
    tab = book.insertSheet(tabName);
    tab.getRange(1, 1, 1, columns.length).setValues([columns]).setFontWeight("bold").setBackground("#d4af37");
    tab.setFrozenRows(1);
  }
  return tab;
}

// Saves the screenshot (sent as text "data:image/jpeg;base64,....") as a file in Drive
function saveScreenshot(d) {
  const match = /^data:(image\/[a-zA-Z+.-]+);base64,(.+)$/.exec(d.screenshot);
  if (!match) throw new Error("Screenshot is not a valid image");
  if (match[2].length > 7000000) throw new Error("Screenshot is too big");

  const type = match[1];
  const extension = type.split("/")[1].replace("jpeg", "jpg");
  const safeName = String(d.name).replace(/[^a-zA-Z0-9]+/g, "_").slice(0, 30);
  const fileName = safeName + "_" + Utilities.formatDate(new Date(), "Asia/Karachi", "yyyyMMdd_HHmmss") + "." + extension;

  const blob = Utilities.newBlob(Utilities.base64Decode(match[2]), type, fileName);
  const file = getFolder().createFile(blob); // private: only the owner of the Drive can open it
  return { url: file.getUrl(), blob: blob };
}

function getFolder() {
  const found = DriveApp.getFoldersByName(FOLDER_NAME);
  return found.hasNext() ? found.next() : DriveApp.createFolder(FOLDER_NAME);
}

// Email to the society Gmail (screenshot attached when there is one)
function sendEmail(subject, rows, blob) {
  const table = rows
    .map((r) => "<tr><td style='padding:4px 12px 4px 0'><b>" + r[0] + "</b></td><td>" + escapeHtml(r[1]) + "</td></tr>")
    .join("");
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: "[SAW Website] " + subject,
    htmlBody: "<h3>" + escapeHtml(subject) + "</h3><table>" + table + "</table>",
    attachments: blob ? [blob] : [],
  });
}

function tellAdminAboutError(error, e) {
  let text = "";
  try {
    const d = JSON.parse(e.postData.contents);
    delete d.screenshot; // too long for an email
    text = JSON.stringify(d, null, 2);
  } catch (ignored) {}
  MailApp.sendEmail(NOTIFY_EMAIL, "[SAW Website] A form FAILED to save", "Error: " + error.message + "\n\nForm data:\n" + text);
}

function now() {
  return Utilities.formatDate(new Date(), "Asia/Karachi", "yyyy-MM-dd HH:mm");
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function reply(text) {
  return ContentService.createTextOutput(text);
}


// ----- 5. Run this ONCE by hand (setup step 3): creates the tabs + folder and asks for permissions -----
function setup() {
  getTab("Members", MEMBER_COLUMNS);
  getTab("Messages", MESSAGE_COLUMNS);
  getFolder();

  // Remove the empty default tab "Sheet1"
  const empty = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Sheet1");
  if (empty && empty.getLastRow() === 0) SpreadsheetApp.getActiveSpreadsheet().deleteSheet(empty);

  MailApp.sendEmail(NOTIFY_EMAIL, "[SAW Website] Backend setup done", "The tabs, the Drive folder and the email permission are ready.");
}
