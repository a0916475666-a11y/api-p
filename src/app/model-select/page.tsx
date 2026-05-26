import type { Metadata } from "next";
import { ModelRecommender } from "@/components/models/model-recommender";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "模型择优",
};

export default function ModelSelectPage() {
  return (
    <PageShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Selector" title="模型择优">
          <p>选择任务场景和优先维度，快速比较可用模型。</p>
        </SectionHeading>
        <div className="mt-8">
          <ModelRecommender />
        </div>
      </section>
    </PageShell>
  );
}
