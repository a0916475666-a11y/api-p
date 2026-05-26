"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { StatusBadge } from "@/components/status-badge";
import { filterLeaderboard } from "@/data/selectors";
import { scenarioLabels } from "@/data/seed";
import type { Scenario, SiteStatus } from "@/data/types";
import { compactNumber, percent } from "@/lib/utils";

const pageSize = 5;

export function SiteExplorer() {
  const [scenario, setScenario] = useState<Scenario | "all">("all");
  const [status, setStatus] = useState<SiteStatus | "all">("all");
  const [sort, setSort] = useState<"score" | "latency" | "success" | "traffic">(
    "score",
  );
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const rows = useMemo(
    () => filterLeaderboard({ scenario, status, sort, query }),
    [scenario, status, sort, query],
  );

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const visibleRows = rows.slice((safePage - 1) * pageSize, safePage * pageSize);

  const resetPage = <T,>(setter: (value: T) => void, value: T) => {
    setter(value);
    setPage(1);
  };

  return (
    <div className="space-y-5">
      <div className="grid gap-3 rounded-lg border bg-card/82 p-4 md:grid-cols-[1fr_160px_160px_160px]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => resetPage(setQuery, event.target.value)}
            placeholder="搜索站点、标签、能力"
            className="pl-9"
          />
        </label>
        <Select
          value={scenario}
          onChange={(event) =>
            resetPage(setScenario, event.target.value as Scenario | "all")
          }
        >
          <option value="all">全部场景</option>
          {Object.entries(scenarioLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
        <Select
          value={status}
          onChange={(event) =>
            resetPage(setStatus, event.target.value as SiteStatus | "all")
          }
        >
          <option value="all">全部状态</option>
          <option value="stable">稳定</option>
          <option value="watch">观察</option>
          <option value="limited">限速</option>
        </Select>
        <Select
          value={sort}
          onChange={(event) =>
            resetPage(
              setSort,
              event.target.value as "score" | "latency" | "success" | "traffic",
            )
          }
        >
          <option value="score">综合评分</option>
          <option value="latency">最低延迟</option>
          <option value="success">成功率</option>
          <option value="traffic">调用量</option>
        </Select>
      </div>

      <div className="hidden overflow-hidden rounded-lg border bg-card/86 md:block">
        <table className="w-full table-fixed text-sm">
          <thead className="border-b bg-muted/60 text-left text-xs text-muted-foreground">
            <tr>
              <th className="w-16 px-4 py-3">排名</th>
              <th className="px-4 py-3">站点</th>
              <th className="w-24 px-4 py-3">状态</th>
              <th className="w-24 px-4 py-3">评分</th>
              <th className="w-28 px-4 py-3">延迟</th>
              <th className="w-28 px-4 py-3">成功率</th>
              <th className="w-28 px-4 py-3">月调用</th>
              <th className="w-24 px-4 py-3 text-right">详情</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((site) => (
              <tr key={site.slug} className="border-b last:border-b-0">
                <td className="px-4 py-4 font-mono text-muted-foreground">
                  #{site.rank}
                </td>
                <td className="px-4 py-4">
                  <div className="font-medium text-foreground">{site.name}</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {site.scenarios.map((item) => (
                      <Badge key={item} variant="secondary">
                        {scenarioLabels[item]}
                      </Badge>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={site.status} />
                </td>
                <td className="px-4 py-4 font-mono text-primary">
                  {site.score.toFixed(1)}
                </td>
                <td className="px-4 py-4 font-mono">{site.latencyMs}ms</td>
                <td className="px-4 py-4 font-mono">{percent(site.successRate)}</td>
                <td className="px-4 py-4 font-mono">
                  {compactNumber(site.monthlyRequests)}
                </td>
                <td className="px-4 py-4 text-right">
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/sites/${site.slug}`}>
                      打开
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 md:hidden">
        {visibleRows.map((site) => (
          <Card key={site.slug}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-muted-foreground">#{site.rank}</p>
                  <h2 className="mt-1 text-base font-semibold">{site.name}</h2>
                </div>
                <StatusBadge status={site.status} />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <MetricMini label="评分" value={site.score.toFixed(1)} />
                <MetricMini label="延迟" value={`${site.latencyMs}ms`} />
                <MetricMini label="成功率" value={percent(site.successRate)} />
              </div>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {site.summary}
              </p>
              <Button asChild className="mt-4 w-full" variant="secondary">
                <Link href={`/sites/${site.slug}`}>
                  查看详情
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="rounded-lg border bg-card/80 p-10 text-center text-sm text-muted-foreground">
          没有匹配的站点。
        </div>
      ) : (
        <div className="flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>
            共 {rows.length} 个结果，第 {safePage}/{pageCount} 页
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={safePage <= 1}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
            >
              上一页
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={safePage >= pageCount}
              onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
            >
              下一页
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricMini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border bg-muted/50 p-2">
      <p className="text-muted-foreground">{label}</p>
      <p className="mt-1 font-mono text-foreground">{value}</p>
    </div>
  );
}
