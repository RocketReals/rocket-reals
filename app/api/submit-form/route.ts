/**
 * POST /api/submit-form
 * ─────────────────────────────────────────────────────────────────────────────
 * Nhận data từ BookCallForm và ghi vào sheet "BookCall" trong Google Spreadsheet.
 *
 * Cột trong sheet (theo thứ tự):
 *  A: Timestamp  |  B: First Name  |  C: Last Name  |  D: Email
 *  E: Company    |  F: Message
 */

import { NextRequest, NextResponse } from "next/server";
import { appendToSheet } from "@/lib/google-sheets";

// ─── Types ────────────────────────────────────────────────────────────────────

type BookCallPayload = {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  message?: string;
};

// ─── Handler ──────────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as BookCallPayload;

    // ── Validate bắt buộc ──────────────────────────────────────────────────
    if (!body.firstName || !body.lastName || !body.email || !body.company) {
      return NextResponse.json(
        { error: "Thiếu thông tin bắt buộc." },
        { status: 400 }
      );
    }

    // ── Chuẩn bị hàng dữ liệu ─────────────────────────────────────────────
    const timestamp = new Date().toLocaleString("en-US", {
      timeZone: "America/New_York",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

    const row = [
      timestamp,
      body.firstName.trim(),
      body.lastName.trim(),
      body.email.trim().toLowerCase(),
      body.company.trim(),
      (body.message ?? "").trim(),
    ];

    // ── Ghi vào sheet "BookCall" (hoặc mock nếu chưa có credentials) ────────
    const isMock =
      !process.env.GOOGLE_SHEET_ID ||
      process.env.GOOGLE_SHEET_ID === "your_google_sheet_id_here";

    if (isMock) {
      console.log("\n[MOCK] /api/submit-form — Google Sheets chưa cấu hình.");
      console.log("[MOCK] Dữ liệu nhận được:", {
        timestamp: row[0],
        firstName: row[1],
        lastName: row[2],
        email: row[3],
        company: row[4],
        message: row[5],
      });
      console.log("[MOCK] Điền GOOGLE_SHEET_ID vào .env.local để ghi thật.\n");
    } else {
      await appendToSheet("BookCall", row);
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("[/api/submit-form] Error:", error);
    return NextResponse.json(
      { error: "Không thể ghi dữ liệu. Vui lòng thử lại sau." },
      { status: 500 }
    );
  }
}
