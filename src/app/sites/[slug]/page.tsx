import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Shield, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageShell } from "@/components/page-shell";
import { StatusBadge } from "@/components/status-badge";
import { getSiteBySlug, getSiteModels } from "@/data/selectors";
import { scenarioLabels, sites } from "@/data/seed";
import { percent } from "@/lib/utils";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return sites.map((site) => ({ slug: site.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const site = getSiteBySlug(slug);
  return {
    title: site ? site.name : "站点详情",
  };
}

export default async function SiteDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const site = getSiteBySlug(slug);

  if (!site) {
    notFound();
  }

  const models = getSiteModels(site.slug);

  return (
    <PageShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/sites">
            <ArrowLeft className="size-4" />
            返回排行
          </Link>
        </Button>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-semibold tracking-normal sm:text-4xl">
                {site.name}
              </h1>
              <StatusBadge status={site.status} />
            </div>
            <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
              {site.summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {site.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>接口概览</CardTitle>
              <CardDescription>{site.baseUrl}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <Row label="分类" value={site.category} />
              <Row label="计费" value={`${site.billing} · ${site.priceLevel}价`} />
              <Row label="试用" value={site.trialCredit} />
              <Row label="检查时间" value={site.lastChecked} />
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="综合评分" value={site.score.toFixed(1)} />
          <Stat label="可用率" value={percent(site.uptime)} />
          <Stat label="成功率" value={percent(site.successRate)} />
          <Stat label="延迟" value={`${site.latencyMs}ms`} />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>能力</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {site.scenarios.map((scenario) => (
                <Badge key={scenario}>{scenarioLabels[scenario]}</Badge>
              ))}
              {site.formats.map((format) => (
                <Badge key={format} variant="info">
                  {format}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>模型</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {models.map((model) => (
                <div
                  key={model.id}
                  className="flex items-center justify-between gap-3 rounded-md border bg-muted/40 p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{model.name}</p>
                    <p className="text-xs text-muted-foreground">{model.provider}</p>
                  </div>
                  <Badge variant="secondary">{model.family}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>优势</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {site.strengths.map((item) => (
                <p key={item} className="flex gap-3 text-sm text-muted-foreground">
                  <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
                  {item}
                </p>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>风险</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {site.risks.map((item) => (
                <p key={item} className="flex gap-3 text-sm text-muted-foreground">
                  <Shield className="mt-0.5 size-4 shrink-0 text-amber-200" />
                  {item}
                </p>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="mt-8">
          <Button asChild>
            <Link href="/api-key-tester">
              去测试 Key
              <ExternalLink className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </PageShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b pb-3 last:border-b-0 last:pb-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right text-foreground">{value}</span>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-card/82 p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-2 font-mono text-2xl font-semibold text-foreground">{value}</p>
    </div>
  );
}
