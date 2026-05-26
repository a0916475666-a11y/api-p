import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { SiteExplorer } from "@/components/sites/site-explorer";

export const metadata: Metadata = {
  title: "站点排行",
};

export default function SitesPage() {
  return (
    <PageShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Leaderboard" title="站点排行">
          <p>按稳定性、延迟、成功率和调用规模对中转站进行排序。</p>
        </SectionHeading>
        <div className="mt-8">
          <SiteExplorer />
        </div>
      </section>
    </PageShell>
  );
}
