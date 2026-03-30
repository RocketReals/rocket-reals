/**
 * lib/google-sheets.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Helper để ghi data vào Google Sheets qua Service Account.
 * Chỉ chạy ở phía server (API Routes / Server Actions).
 *
 * Setup:
 *  1. Tạo Service Account trên Google Cloud Console
 *  2. Enable Google Sheets API
 *  3. Share Sheet với email Service Account (Editor permission)
 *  4. Điền GOOGLE_SHEET_ID, GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY vào .env.local
 */

import { google } from "googleapis";

// ─── Auth ─────────────────────────────────────────────────────────────────────

function getAuth() {
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;

  if (!privateKey || !clientEmail) {
    throw new Error(
      "Google Sheets: Thiếu GOOGLE_PRIVATE_KEY hoặc GOOGLE_SERVICE_ACCOUNT_EMAIL trong .env.local"
    );
  }

  return new google.auth.GoogleAuth({
    credentials: {
      client_email: clientEmail,
      private_key: privateKey,
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
}

// ─── Core append function ─────────────────────────────────────────────────────

/**
 * Ghi 1 hàng dữ liệu vào cuối sheet được chỉ định.
 * @param sheetName  Tên tab trong Spreadsheet (ví dụ: "BookCall" hoặc "Newsletter")
 * @param row        Mảng giá trị theo thứ tự cột (ví dụ: ["2026-03-30", "Jane", "jane@co.com"])
 */
export async function appendToSheet(sheetName: string, row: string[]) {
  const sheetId = process.env.GOOGLE_SHEET_ID;

  if (!sheetId) {
    throw new Error("Google Sheets: Thiếu GOOGLE_SHEET_ID trong .env.local");
  }

  const auth = getAuth();
  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: `${sheetName}!A1`,           // Luôn tìm hàng trống tiếp theo từ A1
    valueInputOption: "USER_ENTERED",   // Cho phép Google tự parse ngày/số
    insertDataOption: "INSERT_ROWS",    // Chèn hàng mới, không ghi đè
    requestBody: {
      values: [row],
    },
  });
}
