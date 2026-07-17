import { NextResponse } from "next/server";
import { Resend } from "resend";

/**
 * 問い合わせフォーム → メール送信。
 *
 * ⚠️⚠️ このテンプレートには **レート制限・スパム対策（honeypot / Turnstile）・
 *      Origin チェックが入っていません。**
 *      これは「公開・無認証の POST でメールを送る」エンドポイントです。
 *      前プロジェクトはこの状態で公開しました（＝既知の穴。運良く問題が出なかっただけ）。
 *      **本番に出す前に最低でも honeypot + レート制限を足すこと。**
 */

type Channel = "contact" | "meeting";

/**
 * ★ チャネル別の上書き ＋ 共通フォールバック。
 *   1 つのエンドポイントで N 個のフォームを捌ける。各チャネルは
 *   key/from/to を個別に上書きでき、無ければ共通値を継承する。
 *
 * ⚠️ env はリクエスト毎に読むこと（モジュールスコープでキャッシュしない）。
 *    そうすれば `wrangler secret put` で差し替えたとき **再デプロイ不要**で効く。
 *    公開直前に from/to を差し替える場面で効いてくる。
 */
function getMailSettings(channel: Channel) {
  const prefix = channel === "meeting" ? "MEETING_" : "CONTACT_";
  return {
    apiKey: process.env[`${prefix}RESEND_API_KEY`] ?? process.env.RESEND_API_KEY,
    from: process.env[`${prefix}INQUIRY_FROM_EMAIL`] ?? process.env.INQUIRY_FROM_EMAIL,
    to: process.env[`${prefix}INQUIRY_TO_EMAIL`] ?? process.env.INQUIRY_TO_EMAIL,
  };
}

/** HTML メール本文に値を差し込む前に必ず通すこと。差し込み箇所は 1 つ残らず。 */
function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** ⚠️ 順序が重要: **エスケープしてから** 改行を <br> にする（逆だと <br> ごと潰れる）。 */
function toHtmlBody(text: string): string {
  return escapeHtml(text).replaceAll("\n", "<br />");
}

const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(request: Request) {
  const body = (await request.json()) as Record<string, string | undefined>;
  const channel: Channel = body.type === "meeting" ? "meeting" : "contact";
  const { name, email, message } = body;

  if (!name || !email || !message) {
    return NextResponse.json({ message: "必須項目が未入力です。" }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ message: "メールアドレスの形式が正しくありません。" }, { status: 400 });
  }

  const { apiKey, from, to } = getMailSettings(channel);

  // ⚠️ 設定が無いときは **fail closed**（500）。「とりあえず 200 を返す」は絶対にしない。
  //    送れていないのに送れたと言うのが最悪。
  if (!apiKey || !from || !to) {
    return NextResponse.json({ message: "メール送信設定が未完了です。" }, { status: 500 });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email, // 返信が送信者に届くように
      subject: `[${channel}] ${name} 様から新規送信`,
      text: `お名前: ${name}\nメール: ${email}\n\n${message}`,
      html: `<p>お名前: ${escapeHtml(name)}</p><p>メール: ${escapeHtml(email)}</p><p>${toHtmlBody(message)}</p>`,
    });

    if (error) throw new Error(error.message);
    return NextResponse.json({ message: "送信を受け付けました。" });
  } catch (error) {
    // ★ dev では原因を出し、prod では伏せる（攻撃者に内部情報を渡さない）
    const detail = error instanceof Error ? error.message : String(error);
    console.error("[inquiry] send failed:", detail);
    return NextResponse.json(
      {
        message:
          process.env.NODE_ENV === "development"
            ? `メール送信に失敗しました: ${detail}`
            : "メール送信に失敗しました。時間をおいてお試しください。",
      },
      { status: 500 },
    );
  }
}

/**
 * ── 公開前に必ず確認 ────────────────────────────────────────────────
 *
 * ⚠️ 「フォームが動いた」を早合点しないこと。
 *    送信ドメインが未認証だと、多くのサービスは「共有ドメインから、アカウント登録
 *    アドレス 1 件にだけ」送れる。前プロジェクトはたまたま
 *    「登録アドレス ＝ 問い合わせ受信先」だったので **疎通してしまい**、
 *    一度は「OK」と判断しかけた。
 *    実際には共有ドメイン送信なので迷惑メール行き ―― **その状態で公開してはいけない。**
 *
 *    ドメイン認証に要るのは MX + SPF + DKIM（DMARC は認証には不要）。
 *    認証済みドメインが縛るのは `from` だけで `to` は自由。
 *    → DNS を触れるドメインが 1 つでもあれば、任意の宛先に送れる。本番ドメインでなくてよい。
 *
 * ⚠️ 日本語を含むテストを **curl で送らないこと**（Windows の Git Bash で文字化けする）。
 *    Node の fetch を使う。
 *    → 04-reflection/INCIDENTS.md V-04
 */
