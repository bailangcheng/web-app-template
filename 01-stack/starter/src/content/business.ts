import type { BusinessItem } from "./types";

/**
 * ダミーの事業データ（架空の「株式会社サンプル」）。
 * 実プロジェクトでは値・画像パスを差し替える。shape は types.ts の BusinessItem に準拠。
 */
export const businessItems: BusinessItem[] = [
  {
    slug: "digital",
    title: "デジタルソリューション事業",
    eyebrow: "DIGITAL SOLUTION",
    summary:
      "Webサイトから業務システムまで、企画・設計・開発・運用をワンストップでご提供します。お客様のビジネスに最適なかたちで技術を実装します。",
    imageSrc: "/images/business-digital.svg",
    imageAlt: "デジタルソリューション事業のイメージ",
    bodyHtml: `<p>コーポレートサイトやサービスサイトの構築から、社内業務を支える基幹システムの開発まで、幅広い領域に対応いたします。要件定義の段階からお客様と伴走し、本当に必要な機能を見極めることを大切にしています。</p>
<p>開発後の運用・保守までを一貫してサポートするため、導入後も安心してご利用いただけます。技術の変化にも柔軟に対応し、長くお使いいただけるシステムをご提供します。</p>`,
    features: [
      {
        title: "ワンストップ対応",
        description: "企画から運用まで一貫して対応し、窓口を一本化します。",
      },
      {
        title: "課題起点の設計",
        description: "技術ありきではなく、お客様の課題から最適な手段を選定します。",
      },
      {
        title: "継続的な保守",
        description: "リリース後も定期的な改善と保守で安定稼働を支えます。",
      },
    ],
  },
  {
    slug: "product",
    title: "プロダクト事業",
    eyebrow: "PRODUCT",
    summary:
      "現場の声から生まれた自社製品を企画・開発・販売しています。導入しやすく、日々の業務にすぐ役立つ製品づくりを追求します。",
    imageSrc: "/images/business-product.svg",
    imageAlt: "プロダクト事業のイメージ",
    bodyHtml: `<p>私たちは、お客様との対話のなかで見えてきた課題を起点に、自社製品を開発しています。専門知識がなくても直感的に使えることを重視し、導入のハードルを下げることにこだわっています。</p>
<p>販売後もお客様の声を継続的に取り入れ、機能の改善やアップデートを重ねています。使うほどに価値が高まる製品を目指しています。</p>`,
    features: [
      {
        title: "現場起点の企画",
        description: "実際の業務課題を起点に、必要とされる機能を設計します。",
      },
      {
        title: "かんたん導入",
        description: "専門知識がなくても、導入初日から使い始められます。",
      },
      {
        title: "継続的な改善",
        description: "利用者の声を反映し、アップデートを継続します。",
      },
    ],
  },
  {
    slug: "consulting",
    title: "コンサルティング事業",
    eyebrow: "CONSULTING",
    summary:
      "DX推進や業務改善のご相談に、戦略立案から実行支援まで伴走します。第三者の視点で、次の一手を明確にします。",
    imageSrc: "/images/business-consulting.svg",
    imageAlt: "コンサルティング事業のイメージ",
    bodyHtml: `<p>「何から手をつければよいか分からない」というご相談を数多くいただいてきました。私たちは現状を丁寧に整理し、優先順位を明確にしたうえで、実行可能な計画へと落とし込みます。</p>
<p>計画づくりで終わらせず、現場での実行までしっかりと伴走することが私たちの強みです。社内に知見が残るよう、内製化の支援にも力を入れています。</p>`,
    features: [
      {
        title: "現状の可視化",
        description: "課題を客観的に整理し、取り組むべき優先順位を明確にします。",
      },
      {
        title: "実行まで伴走",
        description: "提案だけで終わらせず、現場での実行を支援します。",
      },
      {
        title: "内製化支援",
        description: "支援終了後も自走できるよう、社内への知見移転を進めます。",
      },
    ],
  },
];

/** slug から事業を1件取得する。存在しなければ undefined。 */
export function getBusiness(slug: string): BusinessItem | undefined {
  return businessItems.find((item) => item.slug === slug);
}

/** ホームの Strengths セクション用の型。 */
export type Strength = {
  no: string;
  title: string;
  body: string;
};

/** ホームの「強み」3項目。 */
export const strengths: Strength[] = [
  {
    no: "01",
    title: "ワンストップの対応力",
    body: "企画・開発・運用までを社内で一貫対応。複数の外注をまとめる手間なく、スピーディに形にします。",
  },
  {
    no: "02",
    title: "課題に寄り添う提案",
    body: "技術を押し付けるのではなく、お客様の課題を起点に最適な手段をご提案します。",
  },
  {
    no: "03",
    title: "導入後も続く伴走",
    body: "納品して終わりではありません。運用・改善まで長期的にお付き合いし、成果を支えます。",
  },
];
