import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BadgeCheck,
  FlaskConical,
  Gauge,
  Network,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MetricCard } from "@/components/metric-card";
import { PageShell } from "@/components/page-shell";
import { StatusBadge } from "@/components/status-badge";
import { getLatestNotices, getLeaderboard, getSiteStats } from "@/data/selectors";
import { scenarioLabels } from "@/data/seed";
import { percent } from "@/lib/utils";

export default function Home() {
  const stats = getSiteStats();
  const leaders = getLeaderboard().slice(0, 3);
  const latestNotices = getLatestNotices(3);

  return (
    <PageShell>
      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-16">
        <div className="min-w-0 flex flex-col justify-center">
          <Badge className="mb-5 w-fit">
            <Sparkles className="size-3.5" />
            AI 中转站导航与测试平台
          </Badge>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-normal text-foreground sm:text-5xl">
            Relay Lens
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            面向开发者的中转站排行、模型价格目录、择优推荐和 API Key
            连通性测试工作台。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/sites">
                <Activity className="size-4" />
                查看排行
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/api-key-tester">
                <FlaskConical className="size-4" />
                测试 Key
              </Link>
            </Button>
          </div>
        </div>

        <div className="min-w-0 rounded-lg border bg-card/86 p-4 shadow-[0_24px_100px_rgba(0,0,0,0.34)]">
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <p className="text-sm font-medium">今日监测</p>
              <p className="text-xs text-muted-foreground">2026-05-25 09:20</p>
            </div>
            <Badge variant="info">MVP 数据集</Badge>
          </div>
          <div className="mt-4 grid gap-3">
            {leaders.map((site) => (
              <Link
                key={site.slug}
                href={`/sites/${site.slug}`}
                className="focus-ring rounded-md border bg-muted/40 p-4 transition-colors hover:bg-muted"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground">
                        #{site.rank}
                      </span>
                      <h2 className="font-medium">{site.name}</h2>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">
                      {site.summary}
                    </p>
                  </div>
                  <StatusBadge status={site.status} />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                  <Mini label="评分" value={site.score.toFixed(1)} />
                  <Mini label="延迟" value={`${site.latencyMs}ms`} />
                  <Mini label="成功率" value={percent(site.successRate)} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            label="收录站点"
            value={`${stats.siteCount}`}
            hint="综合、专线、企业网关"
            icon={<Network className="size-4" />}
          />
          <MetricCard
            label="模型条目"
            value={`${stats.modelCount}`}
            hint="Chat / Code / Image / Video"
            icon={<Sparkles className="size-4" />}
          />
          <MetricCard
            label="稳定站点"
            value={`${stats.stableCount}`}
            hint={`平均可用率 ${percent(stats.averageUptime)}`}
            icon={<BadgeCheck className="size-4" />}
          />
          <MetricCard
            label="平均延迟"
            value={`${stats.averageLatency}ms`}
            hint="基于种子数据计算"
            icon={<Gauge className="size-4" />}
          />
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <Card>
          <CardHeader>
            <CardTitle>模型择优</CardTitle>
            <CardDescription>按场景和目标维度输出 Top 5 推荐。</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {Object.entries(scenarioLabels).map(([value, label]) => (
              <Link
                key={value}
                href={`/model-select?scenario=${value}`}
                className="focus-ring flex items-center justify-between rounded-md border bg-muted/40 p-4 text-sm hover:bg-muted"
              >
                <span>{label}</span>
                <ArrowUpRight className="size-4 text-muted-foreground" />
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>最新公告</CardTitle>
            <CardDescription>维护、降价、新模型和风控提示。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {latestNotices.map((notice) => (
              <Link
                key={notice.id}
                href="/relay-notices"
                className="focus-ring block rounded-md border bg-muted/40 p-4 hover:bg-muted"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium">{notice.title}</span>
                  <Badge variant={notice.severity === "high" ? "danger" : "secondary"}>
                    {notice.type}
                  </Badge>
                </div>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  {notice.summary}
                </p>
              </Link>
            ))}
          </CardContent>
        </Card>
      </section>
    </PageShell>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-background/60 p-2">
      <p className="text-muted-foreground">{label}</p>
      <p className="mt-1 font-mono text-foreground">{value}</p>
    </div>
  );
}
