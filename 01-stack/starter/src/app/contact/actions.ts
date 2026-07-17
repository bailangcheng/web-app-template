"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { sendInquiry } from "@/lib/mail/send-inquiry";

/**
 * お問い合わせフォームの Server Action。
 * ・<form action> から呼ばれるので JS 無効でも動く（プログレッシブ・エンハンスメント）。
 * ・検証・honeypot・（任意）Turnstile 検証はすべてサーバ側。
 * ・成功時は /contact/thanks に redirect（CV 計測用の独立URL）。
 */

const schema = z.object({
  inquiryType: z.string().min(1, "お問い合わせ種別を選択してください。"),
  company: z.string().max(100).optional().or(z.literal("")),
  name: z.string().min(1, "お名前を入力してください。").max(100),
  kana: z.string().max(100).optional().or(z.literal("")),
  email: z.string().min(1, "メールアドレスを入力してください。").email("メールアドレスの形式が正しくありません。"),
  tel: z.string().max(20).optional().or(z.literal("")),
  message: z.string().min(1, "お問い合わせ内容を入力してください。").max(2000),
  consent: z.literal("on", { message: "個人情報の取り扱いへの同意が必要です。" }),
});

export type ContactState = {
  ok: boolean;
  errors?: Record<string, string>;
  values?: Record<string, string>;
  formError?: string;
};

async function verifyTurnstile(token: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // 未設定なら Turnstile は無効（honeypot + サーバ検証のみ）
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ secret, response: token }),
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function submitInquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // honeypot: bot が埋める隠しフィールド。値が入っていたら成功を装って握り潰す。
  if ((formData.get("company_url") as string)?.length) {
    redirect("/contact/thanks");
  }

  const raw = {
    inquiryType: String(formData.get("inquiryType") ?? ""),
    company: String(formData.get("company") ?? ""),
    name: String(formData.get("name") ?? ""),
    kana: String(formData.get("kana") ?? ""),
    email: String(formData.get("email") ?? ""),
    tel: String(formData.get("tel") ?? ""),
    message: String(formData.get("message") ?? ""),
    consent: String(formData.get("consent") ?? ""),
  };

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return { ok: false, errors, values: raw };
  }

  const turnstileOk = await verifyTurnstile(formData.get("cf-turnstile-response") as string | null);
  if (!turnstileOk) {
    return { ok: false, formError: "認証に失敗しました。時間をおいて再度お試しください。", values: raw };
  }

  const result = await sendInquiry({
    channel: "contact",
    inquiryType: parsed.data.inquiryType,
    company: parsed.data.company || undefined,
    name: parsed.data.name,
    kana: parsed.data.kana || undefined,
    email: parsed.data.email,
    tel: parsed.data.tel || undefined,
    message: parsed.data.message,
  });

  if (!result.ok) {
    const formError =
      result.reason === "unconfigured"
        ? "メール送信設定が未完了です。時間をおいてお試しください。"
        : "送信に失敗しました。時間をおいて再度お試しください。";
    return { ok: false, formError, values: raw };
  }

  redirect("/contact/thanks");
}
