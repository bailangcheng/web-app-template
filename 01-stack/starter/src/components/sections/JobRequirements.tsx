import { Button } from "@/components/ui/Button";
import { DefinitionList } from "@/components/ui/DefinitionList";
import type { JobPosting } from "@/content/types";

type JobRequirementsProps = {
  jobs: JobPosting[];
};

/**
 * 募集要項。求人ごとに タイトル + DefinitionList（募集条件の <dl>）を縦積み。
 * 末尾にお問い合わせ（応募）への CTA を1つ置く。
 */
export function JobRequirements({ jobs }: JobRequirementsProps) {
  return (
    <div className="flex flex-col gap-12 md:gap-16">
      {jobs.map((job) => (
        <div key={job.slug}>
          <h3 className="text-h3 font-bold text-ink">{job.title}</h3>
          <DefinitionList rows={job.rows} labelWidth="narrow" className="mt-6" />
        </div>
      ))}
      <div>
        <Button href="/contact" withArrow>
          この求人に応募する
        </Button>
      </div>
    </div>
  );
}
