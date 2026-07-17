import type { Metadata } from "next";
import { ContactCta } from "@/components/sections/ContactCta";
import { JobRequirements } from "@/components/sections/JobRequirements";
import { PageHeader } from "@/components/sections/PageHeader";
import { RecruitIntro } from "@/components/sections/RecruitIntro";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { jobPostings, recruitIntro } from "@/content/recruit";

export const metadata: Metadata = {
  title: "採用情報",
  description: "株式会社サンプルの採用情報・募集要項です。一緒に働く仲間を募集しています。",
  alternates: { canonical: "/recruit" },
};

export default function RecruitPage() {
  return (
    <>
      <PageHeader
        title="採用情報"
        eyebrow="RECRUIT"
        breadcrumbs={[{ name: "ホーム", href: "/" }, { name: "採用情報" }]}
      />
      <Container as="section" className="py-[var(--space-section-y)]">
        <RecruitIntro
          message={recruitIntro.message}
          culture={recruitIntro.culture}
          imageSrc={recruitIntro.imageSrc}
          imageAlt={recruitIntro.imageAlt}
        />
      </Container>
      <div className="bg-surface">
        <Container as="section" className="py-[var(--space-section-y)]">
          <div className="mb-10">
            <SectionHeading eyebrow="REQUIREMENTS" title="募集要項" />
          </div>
          <JobRequirements jobs={jobPostings} />
        </Container>
      </div>
      <Container as="section" className="py-[var(--space-section-y)]">
        <ContactCta heading="ご応募・お問い合わせはこちら" />
      </Container>
    </>
  );
}
