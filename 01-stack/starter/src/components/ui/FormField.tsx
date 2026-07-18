import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  /** true→「必須」赤バッジ, false/未指定→「任意」グレーバッジ。 */
  required?: boolean;
  /** あれば error 表示＋aria-describedby 連携（呼び出し側で input に付与）。 */
  error?: string;
  hint?: string;
  children: ReactNode;
};

/**
 * ラベル＋必須/任意テキストバッジ＋エラー文＋ヒントの共通レイアウト。
 * ・必須は色だけでなく「必須」の語で表現（グレースケールでも可読）。
 * ・error は <p role="alert" id={`${id}-error`}> で返す規約。
 *   input 側で aria-invalid / aria-describedby={`${id}-error`} を付けること。
 * responsive: 単一DOM。ラベルは常に上配置。
 */
export function FormField({ id, label, required = false, error, hint, children }: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="flex items-center gap-2 font-bold text-ink">
        {label}
        {required ? (
          // 白抜き必須バッジ。bg-accent(#ff3f31)は小文字で AA 不合格(3.5:1)なので
          // accent-dark(#c1121f, 6.2:1)を使う。→ globals.css の accent-dark コメント参照。
          <span className="rounded bg-accent-dark px-1.5 py-0.5 text-xs font-bold text-white">必須</span>
        ) : (
          <span className="rounded bg-surface-warm px-1.5 py-0.5 text-xs font-bold text-ink-muted">任意</span>
        )}
      </label>
      {hint ? (
        <p id={hintId} className="text-sm text-ink-muted">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={errorId} role="alert" className="flex items-center gap-1 text-sm font-bold text-accent-dark">
          {error}
        </p>
      ) : null}
    </div>
  );
}
