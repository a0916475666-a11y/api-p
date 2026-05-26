import type { Metadata } from "next";
import { ModelCatalog } from "@/components/models/model-catalog";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "模型目录",
};

export default function ModelsPage() {
  return (
    <PageShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Models" title="模型目录">
          <p>按场景、接口格式和厂商检索模型价格与能力。</p>
        </SectionHeading>
        <div className="mt-8">
          <ModelCatalog />
        </div>
      </section>
    </PageShell>
  );
}
