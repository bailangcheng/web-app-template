import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "送信完了",
  // CV 計測用の独立URL。索引不要。
  robots: { index: false },
  alternates: { canonical: "/contact/thanks" },
};

export default function ThanksPage() {
  return (
    <>
      <PageHeader
        title="送信完了"
        eyebrow="THANK YOU"
        breadcrumbs={[
          { name: "ホーム", href: "/" },
          { name: "お問い合わせ", href: "/contact" },
          { name: "送信完了" },
        ]}
      />
      <Container as="section" className="py-[var(--space-section-y)] text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-pill bg-brand-soft text-brand">
          <Icon name="check" size={32} />
        </span>
        <h2 className="mt-6 text-h2 font-bold text-ink">お問い合わせを受け付けました</h2>
        {/* ⚠️ 和文は1つの物理行に書く。複数行に割るとJSXが節間に半角スペースを挿入する。 */}
        <p className="mx-auto mt-4 max-w-[36rem] text-ink-soft">
          {"この度はお問い合わせいただき、誠にありがとうございます。担当者より通常1営業日以内にご返信いたします。しばらくお待ちください。"}
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/" withArrow>
            トップへ戻る
          </Button>
        </div>
      </Container>
    </>
  );
}
