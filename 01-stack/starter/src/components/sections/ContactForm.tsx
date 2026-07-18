"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitInquiry, type ContactState } from "@/app/contact/actions";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import type { InquiryType } from "@/content/types";

type ContactFormProps = {
  inquiryTypes: InquiryType[];
  /** あれば Turnstile ウィジェットを描画（未設定なら honeypot + サーバ検証のみ）。 */
  turnstileSiteKey?: string;
};

const initialState: ContactState = { ok: false };

const inputClass =
  "w-full rounded-card border border-line-subtle bg-background px-4 py-3 text-ink outline-none focus:border-brand focus-visible:outline-2 focus-visible:outline-brand aria-[invalid=true]:border-accent";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} withArrow>
      {pending ? "送信中…" : "同意して送信する"}
    </Button>
  );
}

/**
 * 問い合わせフォーム（唯一の client セクション）。
 * <form action={formAction}> なので JS 無効でも Server Action が受理・サーバ検証する。
 * エラーは state.errors から FormField 経由で aria-invalid/aria-describedby、
 * 値は state.values で復元。確認画面は挟まない（インライン検証）。
 */
export function ContactForm({ inquiryTypes, turnstileSiteKey }: ContactFormProps) {
  const [state, formAction] = useActionState(submitInquiry, initialState);
  const err = state.errors ?? {};
  const val = state.values ?? {};

  // ヒント(id-hint)とエラー(id-error)の両方を aria-describedby に合成する。
  const describedBy = (id: string, hasHint = false) =>
    [hasHint ? `${id}-hint` : null, err[id] ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
  const invalid = (id: string) => (err[id] ? true : undefined);

  return (
    <form action={formAction} noValidate className="flex max-w-[42rem] flex-col gap-6">
      {state.formError ? (
        <p role="alert" className="rounded-card bg-accent-soft px-4 py-3 font-bold text-accent-dark">
          {state.formError}
        </p>
      ) : null}

      {/* honeypot: 視覚・支援技術から隠す。bot が埋めたら握り潰す。 */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_url">URL（入力しないでください）</label>
        <input id="company_url" name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <FormField id="inquiryType" label="お問い合わせ種別" required error={err.inquiryType}>
        <select
          id="inquiryType"
          name="inquiryType"
          required
          defaultValue={val.inquiryType ?? ""}
          aria-invalid={invalid("inquiryType")}
          aria-describedby={describedBy("inquiryType")}
          className={inputClass}
        >
          <option value="" disabled>
            選択してください
          </option>
          {inquiryTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </FormField>

      <FormField id="company" label="会社名・団体名">
        <input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          defaultValue={val.company ?? ""}
          className={inputClass}
        />
      </FormField>

      <FormField id="name" label="お名前" required error={err.name}>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          defaultValue={val.name ?? ""}
          aria-invalid={invalid("name")}
          aria-describedby={describedBy("name")}
          className={inputClass}
        />
      </FormField>

      <FormField id="kana" label="フリガナ" hint="全角カタカナ">
        <input
          id="kana"
          name="kana"
          type="text"
          autoComplete="off"
          defaultValue={val.kana ?? ""}
          aria-describedby={describedBy("kana", true)}
          className={inputClass}
        />
      </FormField>

      <FormField id="email" label="メールアドレス" required error={err.email}>
        <input
          id="email"
          name="email"
          type="email"
          inputMode="email"
          required
          autoComplete="email"
          defaultValue={val.email ?? ""}
          aria-invalid={invalid("email")}
          aria-describedby={describedBy("email")}
          className={inputClass}
        />
      </FormField>

      <FormField id="tel" label="電話番号">
        {/* 電話は type=tel + inputmode=numeric。type=number にしない・分割しない。 */}
        <input
          id="tel"
          name="tel"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          defaultValue={val.tel ?? ""}
          className={inputClass}
        />
      </FormField>

      <FormField id="message" label="お問い合わせ内容" required error={err.message}>
        <textarea
          id="message"
          name="message"
          required
          rows={8}
          defaultValue={val.message ?? ""}
          aria-invalid={invalid("message")}
          aria-describedby={describedBy("message")}
          className={inputClass}
        />
      </FormField>

      {/* 個人情報の取り扱い同意（必須） */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="consent" className="flex items-start gap-2 text-ink">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            aria-invalid={invalid("consent")}
            aria-describedby={describedBy("consent")}
            className="mt-1 size-5 shrink-0"
          />
          <span>
            <a href="/privacy" target="_blank" rel="noopener noreferrer" className="font-bold text-brand-dark underline underline-offset-2">
              プライバシーポリシー
            </a>
            に同意します
            <span className="ml-2 rounded bg-accent-dark px-1.5 py-0.5 text-xs font-bold text-white">必須</span>
          </span>
        </label>
        {err.consent ? (
          <p id="consent-error" role="alert" className="text-sm font-bold text-accent-dark">
            {err.consent}
          </p>
        ) : null}
      </div>

      {turnstileSiteKey ? (
        // Turnstile を使う場合は next.config.ts の CSP に challenges.cloudflare.com を追加。
        <div className="cf-turnstile" data-sitekey={turnstileSiteKey} />
      ) : null}

      <div className="mt-2">
        <SubmitButton />
      </div>
    </form>
  );
}
