import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type HeroProps = {
  /** トップのキャッチコピー。唯一の h1（font-black）。 */
  catchCopy: string;
  subCopy?: string;
  imageSrc: string;
  imageAlt: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

/**
 * トップのキービジュアル。catchCopy が唯一の h1（font-black / text-display）。
 * responsive: 単一DOM。SP は縦積み（テキスト→画像）、md で2カラム。
 */
export function Hero({ catchCopy, subCopy, imageSrc, imageAlt, primaryCta, secondaryCta }: HeroProps) {
  return (
    <section className="bg-background">
      <Container className="py-[var(--space-section-y)]">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h1 className="text-display font-black text-ink">{catchCopy}</h1>
            {subCopy ? <p className="mt-6 text-lead text-ink-soft">{subCopy}</p> : null}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={primaryCta.href} size="lg" withArrow>
                {primaryCta.label}
              </Button>
              {secondaryCta ? (
                <Button href={secondaryCta.href} size="lg" variant="outline">
                  {secondaryCta.label}
                </Button>
              ) : null}
            </div>
          </div>
          {/* fill 用に relative + aspect でボックスを確保。object-cover でトリミング。 */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
