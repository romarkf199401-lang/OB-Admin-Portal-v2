import { google } from "googleapis";

const sheets = google.sheets("v4");

const auth = new google.auth.GoogleAuth({
  credentials: JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY),
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});

export async function getSheetData(sheetId, range) {
  const client = await auth.getClient();
  const res = await sheets.spreadsheets.values.get({
    auth: client,
    spreadsheetId: sheetId,
    range,
  });
  return res.data.values;
}

export async function updateSheetData(sheetId, range, values) {
  const client = await auth.getClient();
  const res = await sheets.spreadsheets.values.update({
    auth: client,
    spreadsheetId: sheetId,
    range,
    valueInputOption: "USER_ENTERED",
    requestBody: { values },
  });
  return res.data;
}
