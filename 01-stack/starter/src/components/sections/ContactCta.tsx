import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type ContactCtaProps = {
  heading?: string;
  body?: string;
  primary?: { label: string; href: string };
  tel?: string;
};

/**
 * 問い合わせ誘導バンド（bg-brand-soft）。中央寄せ、CTA＋任意の電話番号。
 * responsive: 単一DOM。ボタン群は SP 縦積み、sm で横並び。
 */
export function ContactCta({
  heading = "お気軽にお問い合わせください",
  body,
  primary = { label: "お問い合わせ", href: "/contact" },
  tel,
}: ContactCtaProps) {
  return (
    <section className="bg-brand-soft">
      <Container className="py-[var(--space-section-y-compact)]">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-h2 font-bold text-ink">{heading}</h2>
          {body ? <p className="mt-4 text-ink-soft">{body}</p> : null}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href={primary.href} size="lg" withArrow>
              {primary.label}
            </Button>
            {tel ? (
              <a
                href={`tel:${tel.replace(/[^0-9+]/g, "")}`}
                className="font-display text-h3 font-bold text-brand-dark"
              >
                {tel}
              </a>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
