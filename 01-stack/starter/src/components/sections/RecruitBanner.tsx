import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type RecruitBannerProps = {
  heading: string;
  body?: string;
  cta: { label: string; href: string };
  imageSrc?: string;
};

/**
 * 採用への反転バンド（bg-surface-contrast）。白見出し＋大きめCTA。
 * SectionHeading は使わない（暗背景では text-brand/text-ink の見出しが沈むため手組み）。
 * responsive: 単一DOM。SP は中央寄せ縦積み、md で横並び・左寄せ。
 */
export function RecruitBanner({ heading, body, cta, imageSrc }: RecruitBannerProps) {
  return (
    <section className="bg-surface-contrast">
      <Container className="py-[var(--space-section-y-compact)]">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:gap-12 md:text-left">
          {imageSrc ? (
            // 見出しに添える装飾画像のため alt は空（意味を持たせない）。
            <div className="relative aspect-[3/2] w-full max-w-sm shrink-0 overflow-hidden rounded-card md:w-72">
              <Image
                src={imageSrc}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 18rem"
                className="object-cover"
              />
            </div>
          ) : null}
          <div className="md:max-w-xl">
            <p className="font-display text-sm font-bold uppercase tracking-wide text-white">Recruit</p>
            <h2 className="mt-2 text-h2 font-bold text-white">{heading}</h2>
            {body ? <p className="mt-4 text-white">{body}</p> : null}
          </div>
          <div className="shrink-0">
            <Button href={cta.href} size="lg" variant="primary" withArrow>
              {cta.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
