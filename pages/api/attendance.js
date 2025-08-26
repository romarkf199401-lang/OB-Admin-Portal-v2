import { getSheetData } from "../../lib/sheets";

export default async function handler(req, res) {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  const range = "Attendance!A2:D"; // adjust columns
  const data = await getSheetData(sheetId, range);

  const attendance = data.map(row => ({
    EmployeeName: row[0],
    date: row[1],
    timeIn: row[2],
    timeOut: row[3]
  }));

  res.status(200).json({ Attendance: attendance });
}
