"use client";

import { useMemo, useState } from "react";
import { Cpu, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { getModelCatalog } from "@/data/selectors";
import { scenarioLabels } from "@/data/seed";
import type { ProviderFormat, Scenario } from "@/data/types";
import { currency } from "@/lib/utils";

const formatLabels: Record<ProviderFormat, string> = {
  "openai-chat": "OpenAI Chat",
  "openai-responses": "OpenAI Responses",
  "anthropic-messages": "Anthropic Messages",
  "gemini-generate": "Gemini generateContent",
};

export function ModelCatalog() {
  const [scenario, setScenario] = useState<Scenario | "all">("all");
  const [format, setFormat] = useState<ProviderFormat | "all">("all");
  const [query, setQuery] = useState("");

  const models = useMemo(
    () => getModelCatalog({ scenario, format, query }),
    [scenario, format, query],
  );

  return (
    <div className="space-y-5">
      <div className="grid gap-3 rounded-lg border bg-card/82 p-4 md:grid-cols-[1fr_180px_230px]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索模型、厂商、系列"
            className="pl-9"
          />
        </label>
        <Select
          value={scenario}
          onChange={(event) => setScenario(event.target.value as Scenario | "all")}
        >
          <option value="all">全部场景</option>
          {Object.entries(scenarioLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
        <Select
          value={format}
          onChange={(event) => setFormat(event.target.value as ProviderFormat | "all")}
        >
          <option value="all">全部格式</option>
          {Object.entries(formatLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </Select>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {models.map((model) => (
          <Card key={model.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex size-9 items-center justify-center rounded-md border bg-muted text-primary">
                      <Cpu className="size-4" />
                    </span>
                    <div>
                      <h2 className="font-semibold">{model.name}</h2>
                      <p className="text-xs text-muted-foreground">
                        {model.provider} · {model.family}
                      </p>
                    </div>
                  </div>
                </div>
                <Badge variant="info">{formatLabels[model.format]}</Badge>
              </div>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                {model.notes}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                <Metric label="输入/1M" value={currency(model.inputPrice)} />
                <Metric label="输出/1M" value={currency(model.outputPrice)} />
                <Metric label="上下文" value={`${Math.round(model.contextWindow / 1000)}K`} />
                <Metric label="稳定性" value={`${model.stability}`} />
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {model.scenarios.map((item) => (
                  <Badge key={item} variant="secondary">
                    {scenarioLabels[item]}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {models.length === 0 ? (
        <div className="rounded-lg border bg-card/80 p-10 text-center text-sm text-muted-foreground">
          没有匹配的模型。
        </div>
      ) : null}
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
