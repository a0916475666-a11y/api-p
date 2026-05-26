"use client";

import { useMemo, useState } from "react";
import { BadgeCheck, Gauge, Medal, WalletCards } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getRecommendations } from "@/data/selectors";
import { scenarioLabels } from "@/data/seed";
import type { RecommendationMetric, Scenario } from "@/data/types";
import { currency } from "@/lib/utils";

const metricLabels: Record<RecommendationMetric, string> = {
  quality: "质量最好",
  value: "性价比最优",
  cheap: "最便宜",
  stability: "稳定性最佳",
};

const metrics: { value: RecommendationMetric; icon: typeof Medal }[] = [
  { value: "quality", icon: Medal },
  { value: "value", icon: Gauge },
  { value: "cheap", icon: WalletCards },
  { value: "stability", icon: BadgeCheck },
];

export function ModelRecommender() {
  const [scenario, setScenario] = useState<Scenario>("chat");
  const [metric, setMetric] = useState<RecommendationMetric>("value");

  const recommendations = useMemo(
    () => getRecommendations(scenario, metric),
    [scenario, metric],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <aside className="space-y-4">
        <div className="rounded-lg border bg-card/82 p-4">
          <p className="text-xs font-medium text-muted-foreground">场景</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {Object.entries(scenarioLabels).map(([value, label]) => (
              <Button
                key={value}
                variant={scenario === value ? "default" : "secondary"}
                size="sm"
                onClick={() => setScenario(value as Scenario)}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
        <div className="rounded-lg border bg-card/82 p-4">
          <p className="text-xs font-medium text-muted-foreground">维度</p>
          <div className="mt-3 grid gap-2">
            {metrics.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.value}
                  variant={metric === item.value ? "default" : "secondary"}
                  className="justify-start"
                  onClick={() => setMetric(item.value)}
                >
                  <Icon className="size-4" />
                  {metricLabels[item.value]}
                </Button>
              );
            })}
          </div>
        </div>
      </aside>

      <div className="space-y-3">
        {recommendations.map((model, index) => (
          <Card key={model.id}>
            <CardContent className="p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={index === 0 ? "default" : "secondary"}>
                      Top {index + 1}
                    </Badge>
                    <h2 className="text-lg font-semibold">{model.name}</h2>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {model.notes}
                  </p>
                </div>
                <div className="rounded-md border bg-muted px-4 py-3 text-right">
                  <p className="text-xs text-muted-foreground">推荐分</p>
                  <p className="font-mono text-2xl font-semibold text-primary">
                    {model.rankScore}
                  </p>
                </div>
              </div>
              <div className="mt-4 grid gap-2 text-xs sm:grid-cols-4">
                <Metric label="质量" value={`${model.quality}`} />
                <Metric label="速度" value={`${model.speed}`} />
                <Metric label="稳定性" value={`${model.stability}`} />
                <Metric label="均价/1M" value={currency(model.averagePrice)} />
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {model.availableSites.map((site) => (
                  <Badge key={site.slug} variant="outline">
                    {site.name}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border bg-muted/50 p-3">
      <p className="text-muted-foreground">{label}</p>
      <p className="mt-1 font-mono text-foreground">{value}</p>
    </div>
  );
}
