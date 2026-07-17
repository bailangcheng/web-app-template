import { NextResponse } from "next/server";
import { sendInquiry, type InquiryChannel } from "@/lib/mail/send-inquiry";

/**
 * 問い合わせ API（JSON POST 版）。
 * フォームは通常 Server Action（contact/actions.ts）を使うが、
 * 外部連携や旧クライアントのために JSON エンドポイントも残す。
 * 送信ロジックは src/lib/mail/send-inquiry.ts に集約（Server Action と共有）。
 *
 * ⚠️ 公開・無認証の POST。honeypot / レート制限は呼び出し側 or ここで足すこと。
 *    このテンプレートは最小構成（本番前に対策を追加）。
 */

const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, string | undefined> | null;
  if (!body) {
    return NextResponse.json({ message: "リクエストが不正です。" }, { status: 400 });
  }

  const channel: InquiryChannel = body.type === "meeting" ? "meeting" : "contact";
  const name = body.name?.trim();
  const email = body.email?.trim();
  const message = body.message?.trim();

  if (!name || !email || !message) {
    return NextResponse.json({ message: "必須項目が未入力です。" }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ message: "メールアドレスの形式が正しくありません。" }, { status: 400 });
  }

  const result = await sendInquiry({
    channel,
    inquiryType: body.inquiryType ?? "その他",
    company: body.company?.trim() || undefined,
    name,
    kana: body.kana?.trim() || undefined,
    email,
    tel: body.tel?.trim() || undefined,
    message,
  });

  if (!result.ok) {
    if (result.reason === "unconfigured") {
      return NextResponse.json({ message: "メール送信設定が未完了です。" }, { status: 500 });
    }
    return NextResponse.json(
      {
        message:
          process.env.NODE_ENV === "development"
            ? `メール送信に失敗しました: ${result.detail}`
            : "メール送信に失敗しました。時間をおいてお試しください。",
      },
      { status: 500 },
    );
  }

  return NextResponse.json({ message: "送信を受け付けました。" });
}
