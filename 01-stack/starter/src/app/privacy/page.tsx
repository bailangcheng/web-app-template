import type { Metadata } from "next";
import { LegalDocument } from "@/components/sections/LegalDocument";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "株式会社サンプルのプライバシーポリシー（個人情報保護方針）および外部送信ポリシーです。",
  alternates: { canonical: "/privacy" },
};

// 契約フォームで個人情報を取得するため /privacy は必ず同梱（個人情報保護法 利用目的公表）。
// 外部送信ポリシー節も内包（GA 等の外部送信規律に対応）。
export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="プライバシーポリシー"
        eyebrow="PRIVACY POLICY"
        breadcrumbs={[{ name: "ホーム", href: "/" }, { name: "プライバシーポリシー" }]}
      />
      <Container as="section" size="narrow" className="py-[var(--space-section-y)]">
        <LegalDocument updatedAt="2026-04-01">
          <p>
            {siteConfig.name}（以下「当社」といいます。）は、お客様の個人情報の保護を重要な責務と認識し、
            以下の方針に基づき個人情報を適切に取り扱います。
          </p>
          <h2>1. 個人情報の利用目的</h2>
          <p>当社は、取得した個人情報を以下の目的の範囲内で利用します。</p>
          <ul>
            <li>お問い合わせへの対応、ご連絡のため</li>
            <li>製品・サービスに関するご案内のため</li>
            <li>採用選考および採用活動に関するご連絡のため</li>
          </ul>
          <h2>2. 個人情報の第三者提供</h2>
          <p>
            当社は、法令に定める場合を除き、あらかじめご本人の同意を得ることなく、
            個人情報を第三者に提供いたしません。
          </p>
          <h2>3. 個人情報の開示・訂正・削除</h2>
          <p>
            当社は、ご本人からの個人情報の開示・訂正・削除等のお申し出があった場合、
            ご本人であることを確認のうえ、法令に従い速やかに対応いたします。
          </p>
          <h2>4. お問い合わせ窓口</h2>
          <p>
            本ポリシーに関するお問い合わせは、
            {siteConfig.email}
            までご連絡ください。
          </p>
        </LegalDocument>

        <div className="mt-16">
          <LegalDocument heading="外部送信ポリシー">
            <p>
              当社のウェブサイトでは、サービスの品質向上および利用状況の把握のため、
              以下の外部サービスを利用し、お客様の情報を送信することがあります。
            </p>
            <h3>Google アナリティクス</h3>
            <ul>
              <li>送信先: Google LLC</li>
              <li>送信される情報: 閲覧ページ、リファラー、Cookie 識別子、IPアドレス等</li>
              <li>利用目的: サイトの利用状況の分析・改善</li>
            </ul>
            <p>
              ブラウザの設定により Cookie の送信を無効にすることで、
              これらの情報送信を停止できます。
            </p>
          </LegalDocument>
        </div>
      </Container>
    </>
  );
}
