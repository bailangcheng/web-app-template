"use client";

/**
 * ルートレイアウト自体が壊れたときのフォールバック。
 * 自前の <html><body> を描画する必要がある（layout が使えないため）。
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="ja">
      <body style={{ fontFamily: "sans-serif", margin: 0, padding: "4rem 1.5rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 900 }}>重大なエラーが発生しました</h1>
        <p style={{ marginTop: "1rem", color: "#333" }}>
          ページを再読み込みしてください。
        </p>
        <button
          type="button"
          onClick={reset}
          style={{
            marginTop: "2rem",
            minHeight: 44,
            padding: "0 1.5rem",
            background: "#0071eb",
            color: "#fff",
            border: 0,
            borderRadius: 12,
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          再読み込み
        </button>
      </body>
    </html>
  );
}
