import Image from "next/image";

type RecruitIntroProps = {
  message: string;
  culture?: { title: string; body: string }[];
  imageSrc?: string;
  imageAlt?: string;
};

/**
 * 採用トップの導入。採用メッセージ（\n\n で段落分割）＋任意の画像、
 * その下にカルチャー紹介カード（md で3列）。
 * responsive: 単一DOM。grid-cols-1 → md:grid-cols-*。
 */
export function RecruitIntro({ message, culture, imageSrc, imageAlt }: RecruitIntroProps) {
  const paragraphs = message.split("\n\n");

  return (
    <div>
      <div
        className={
          imageSrc ? "grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center md:gap-12" : ""
        }
      >
        <div className="flex flex-col gap-5">
          {paragraphs.map((para, i) => (
            <p key={i} className="leading-loose text-ink-soft">
              {para}
            </p>
          ))}
        </div>
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt ?? ""}
            width={560}
            height={420}
            className="w-full rounded-card border border-line-subtle object-cover"
          />
        ) : null}
      </div>

      {culture && culture.length > 0 ? (
        <div className="mt-16 md:mt-20">
          {/* 見出し階層を h1→h2→h3 に保つための h2（カードは h3）。 */}
          <h2 className="text-h2 font-bold text-ink">働く環境</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {culture.map((item, i) => (
              <div key={i} className="rounded-card border border-line-subtle p-6 shadow-soft">
                <h3 className="text-lead font-bold text-ink">{item.title}</h3>
                <p className="mt-3 text-ink-soft">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
