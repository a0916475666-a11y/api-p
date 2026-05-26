import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { getLatestNotices, getSiteBySlug } from "@/data/selectors";

export const metadata: Metadata = {
  title: "公告",
};

export default function RelayNoticesPage() {
  const notices = getLatestNotices();

  return (
    <PageShell>
      <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Notices" title="公告">
          <p>收录维护、降价、新增模型与风控提示。</p>
        </SectionHeading>
        <div className="mt-8 space-y-4">
          {notices.map((notice) => {
            const site = getSiteBySlug(notice.siteSlug);
            return (
              <Card key={notice.id}>
                <CardContent className="p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          variant={
                            notice.severity === "high"
                              ? "danger"
                              : notice.severity === "medium"
                                ? "warning"
                                : "secondary"
                          }
                        >
                          <AlertTriangle className="size-3.5" />
                          {notice.type}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {notice.publishedAt}
                        </span>
                      </div>
                      <h2 className="mt-3 text-lg font-semibold">{notice.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {notice.summary}
                      </p>
                    </div>
                    {site ? (
                      <Link
                        href={`/sites/${site.slug}`}
                        className="focus-ring inline-flex items-center gap-2 rounded-md text-sm text-primary hover:text-primary/80"
                      >
                        {site.name}
                        <ArrowUpRight className="size-4" />
                      </Link>
                    ) : null}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
