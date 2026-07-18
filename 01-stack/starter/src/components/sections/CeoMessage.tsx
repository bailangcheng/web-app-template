import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Prose } from "@/components/ui/Prose";

type CeoMessageProps = {
  portraitSrc: string;
  portraitAlt: string;
  /** 第一者HTML本文（Prose html で描画）。body と排他。 */
  bodyHtml?: string;
  /** プレーンテキスト本文。\n\n 区切りで段落化。bodyHtml が無い場合のフォールバック。 */
  body?: string;
  title: string;
  name: string;
};

/**
 * 代表挨拶。SP=肖像(上)/本文(下) → md=肖像(左)/本文(右) の単一グリッド。
 * 本文は bodyHtml があれば Prose html、無ければ body を \n\n で段落分割。
 * 末尾に右寄せの署名（役職 → 氏名）。responsive: 単一DOM。
 */
export function CeoMessage({ portraitSrc, portraitAlt, bodyHtml, body, title, name }: CeoMessageProps) {
  const paragraphs = (body ?? "").split("\n\n").filter((p) => p.trim().length > 0);

  return (
    <Container as="section" className="py-[var(--space-section-y)]">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[320px_1fr] md:gap-12">
        <div>
          <Image
            src={portraitSrc}
            alt={portraitAlt}
            width={320}
            height={400}
            className="h-auto w-full max-w-[320px] rounded-card"
          />
        </div>
        <div>
          {bodyHtml !== undefined ? (
            <Prose html={bodyHtml} />
          ) : (
            <Prose>
              {paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </Prose>
          )}
          <div className="mt-8 text-right">
            <p className="text-sm text-ink-muted">{title}</p>
            <p className="mt-1 text-lead font-bold text-ink">{name}</p>
          </div>
        </div>
      </div>
    </Container>
  );
}
