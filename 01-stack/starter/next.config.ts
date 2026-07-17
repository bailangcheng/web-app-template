import type { NextConfig } from "next";

// CMS の rich text を dangerouslySetInnerHTML で描画する場合、
// たとえ「信頼できる第一者 CMS」でも多層防御として CSP を付ける。
//
// ⚠️ 不変条件（片方だけ変えると壊れる。3 組ある）:
//    1. CSP の img-src  ↔ images.remotePatterns  … 画像ホストは両方に書く
//    2. CSP の font-src / style-src ↔ layout.tsx の <link> … フォント配信元は両方に書く
//    3. globals.css の html{background} ↔ <main> の背景クラス … overscroll 対策
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  // 'unsafe-inline' は Next のインライン bootstrap のため。nonce パイプラインは未導入。
  // → 意図的に受け入れているトレードオフ。理由ごと残すこと（消すと「事故」に見える）。
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: https://images.microcms-assets.io",
  "font-src 'self' data: https://fonts.gstatic.com",
  "connect-src 'self'",
  // ↑ Cloudflare Turnstile を常時使うなら:
  //   script-src に https://challenges.cloudflare.com、frame-src に同ホストを追加。
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },

  // ⚠️ Cloudflare Workers/OpenNext 上では Next の既定 image optimizer が動かない。
  //    設定しないと「最適化したつもりで元バイトをそのまま配る」状態になる。
  //    テンプレート既定は unoptimized（常にビルドが通る安全側）。
  //    本番で最適化したいなら wrangler.jsonc の Images バインディング + loader を設定する。
  images: {
    unoptimized: true,
    // 最適化を有効化する場合、CSP の img-src と必ず一致させる:
    remotePatterns: [{ protocol: "https", hostname: "images.microcms-assets.io" }],
  },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  async redirects() {
    return [
      // ⚠️ URL 設計が固まる前に `permanent: true`（301）を出さないこと。
      //    301 は **ブラウザに無期限にキャッシュされる** ―― 取り消せない。
      //    固まるまでは 307（permanent: false）を使う。
      //    → 04-reflection/INCIDENTS.md R-08
    ];
  },
};

export default nextConfig;
