/**
 * POST /api/subscribe
 * ─────────────────────────────────────────────────────────────────────────────
 * Nhận email từ NewsletterForm / FooterNewsletterForm
 * và ghi vào sheet "Newsletter" trong Google Spreadsheet.
 *
 * Cột trong sheet:
 *  A: Timestamp  |  B: Email  |  C: Source (cta / footer / blog)
 */

import { NextRequest, NextResponse } from "next/server";
import { appendToSheet } from "@/lib/google-sheets";

// ─── Types ────────────────────────────────────────────────────────────────────

type SubscribePayload = {
  email: string;
  source?: "cta" | "footer" | "blog"; // để biết form nào gửi
};

// ─── Handler ──────────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as SubscribePayload;

    // ── Validate ───────────────────────────────────────────────────────────
    if (!body.email || !/^\S+@\S+\.\S+$/.test(body.email)) {
      return NextResponse.json(
        { error: "Email không hợp lệ." },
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
      body.email.trim().toLowerCase(),
      body.source ?? "unknown",
    ];

    // ── Ghi vào sheet "Newsletter" (hoặc mock nếu chưa có credentials) ──────
    const isMock =
      !process.env.GOOGLE_SHEET_ID ||
      process.env.GOOGLE_SHEET_ID === "your_google_sheet_id_here";

    if (isMock) {
      console.log("\n[MOCK] /api/subscribe — Google Sheets chưa cấu hình.");
      console.log("[MOCK] Dữ liệu nhận được:", {
        timestamp: row[0],
        email: row[1],
        source: row[2],
      });
      console.log("[MOCK] Điền GOOGLE_SHEET_ID vào .env.local để ghi thật.\n");
    } else {
      await appendToSheet("Newsletter", row);
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("[/api/subscribe] Error:", error);
    return NextResponse.json(
      { error: "Không thể đăng ký. Vui lòng thử lại sau." },
      { status: 500 }
    );
  }
}
