import { getSheetData } from "../../lib/sheets";

export default async function handler(req, res) {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  const range = "Employees!A2:E"; // adjust columns
  const data = await getSheetData(sheetId, range);

  const employees = data.map((row) => ({
    id: row[0],
    name: row[1],
    role: row[2],
    status: row[3],
  }));

  res.status(200).json({ Employees: employees });
}
