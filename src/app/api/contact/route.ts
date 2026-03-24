import { NextRequest, NextResponse } from "next/server";
import { validateContactForm } from "@/lib/validators";
import { sanitizeInput } from "@/lib/sanitize";
import { isRateLimited } from "@/lib/rateLimit";
import type { ContactFormData, ApiResponse } from "@/types";

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse>> {
  try {
    // レート制限チェック
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          message: "リクエストが多すぎます。しばらく時間をおいて再度お試しください",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactFormData;

    const errors = validateContactForm(body);
    if (errors.length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    // 入力値のサニタイズ（ログ出力の安全性確保）
    const sanitizedBody: ContactFormData = {
      name: sanitizeInput(body.name),
      email: sanitizeInput(body.email),
      message: sanitizeInput(body.message),
    };

    // ログ出力（Vercel Logs で確認可能）
    console.log("[Contact Form Submission]", {
      name: sanitizedBody.name,
      email: sanitizedBody.email,
      message: sanitizedBody.message,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "お問い合わせを受け付けました",
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "送信に失敗しました。時間をおいて再度お試しください",
      },
      { status: 500 }
    );
  }
}
