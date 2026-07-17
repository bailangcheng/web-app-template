import { Resend } from "resend";

/**
 * 問い合わせメール送信の単一ソース。
 * Server Action（contact/actions.ts）と /api/inquiry の両方がこれを呼ぶ。
 * → 送信ロジックを二重化しない。
 */

export type InquiryChannel = "contact" | "meeting";

export type InquiryPayload = {
  channel: InquiryChannel;
  inquiryType: string;
  company?: string;
  name: string;
  kana?: string;
  email: string;
  tel?: string;
  message: string;
};

type MailSettings = { apiKey?: string; from?: string; to?: string };

/**
 * ⚠️ env はリクエスト毎に読む（モジュールスコープでキャッシュしない）。
 *    `wrangler secret put` で差し替えたとき再デプロイ不要で効く。
 */
function getMailSettings(channel: InquiryChannel): MailSettings {
  const prefix = channel === "meeting" ? "MEETING_" : "CONTACT_";
  return {
    apiKey: process.env[`${prefix}RESEND_API_KEY`] ?? process.env.RESEND_API_KEY,
    from: process.env[`${prefix}INQUIRY_FROM_EMAIL`] ?? process.env.INQUIRY_FROM_EMAIL,
    to: process.env[`${prefix}INQUIRY_TO_EMAIL`] ?? process.env.INQUIRY_TO_EMAIL,
  };
}

/** HTML メール本文へ差し込む前に必ず通す。 */
function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** ⚠️ 順序: エスケープしてから改行を <br> にする（逆だと <br> ごと潰れる）。 */
function toHtmlBody(text: string): string {
  return escapeHtml(text).replaceAll("\n", "<br />");
}

export type SendResult = { ok: true } | { ok: false; reason: "unconfigured" | "send_failed"; detail?: string };

export async function sendInquiry(payload: InquiryPayload): Promise<SendResult> {
  const { apiKey, from, to } = getMailSettings(payload.channel);

  // ⚠️ 設定が無ければ fail closed。「とりあえず成功」は絶対にしない。
  if (!apiKey || !from || !to) {
    return { ok: false, reason: "unconfigured" };
  }

  const lines = [
    `種別: ${payload.inquiryType}`,
    payload.company ? `会社名: ${payload.company}` : null,
    `お名前: ${payload.name}`,
    payload.kana ? `フリガナ: ${payload.kana}` : null,
    `メール: ${payload.email}`,
    payload.tel ? `電話: ${payload.tel}` : null,
    "",
    payload.message,
  ].filter((l): l is string => l !== null);

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: payload.email,
      subject: `[${payload.channel}] ${payload.name} 様よりお問い合わせ`,
      text: lines.join("\n"),
      html: lines.map((l) => (l === "" ? "<br />" : `<p>${toHtmlBody(l)}</p>`)).join(""),
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    console.error("[send-inquiry] failed:", detail);
    return { ok: false, reason: "send_failed", detail };
  }
}
