import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

type CompanyIntroProps = {
  heading: string;
  body: string;
  imageSrc: string;
  imageAlt: string;
  cta: { label: string; href: string };
};

/**
 * ホームの会社紹介。画像＋テキストの2カラム。
 * responsive: 単一DOM。SP は縦積み（画像→テキスト）、md で2カラム。
 */
export function CompanyIntro({ heading, body, imageSrc, imageAlt, cta }: CompanyIntroProps) {
  return (
    <section className="bg-surface">
      <Container className="py-[var(--space-section-y)]">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
          {/* fill 用に relative + aspect でボックスを確保。 */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading eyebrow="COMPANY" title={heading} />
            <p className="mt-6 text-ink-soft">{body}</p>
            <div className="mt-8">
              <Button href={cta.href} variant="outline" withArrow>
                {cta.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
