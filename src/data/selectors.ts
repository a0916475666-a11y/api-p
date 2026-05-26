import { models, notices, sites } from "./seed";
import type {
  LeaderboardEntry,
  RecommendationMetric,
  Scenario,
  SiteStatus,
} from "./types";

export function getLeaderboard(): LeaderboardEntry[] {
  return [...sites]
    .sort((a, b) => b.score - a.score)
    .map((site, index) => ({
      ...site,
      rank: index + 1,
      healthLabel:
        site.score >= 93 ? "优秀" : site.score >= 89 ? "良好" : "观察",
    }));
}

export function filterLeaderboard(options: {
  scenario?: Scenario | "all";
  status?: SiteStatus | "all";
  query?: string;
  sort?: "score" | "latency" | "success" | "traffic";
}) {
  const query = options.query?.trim().toLowerCase();

  const filtered = getLeaderboard().filter((site) => {
    const matchesScenario =
      !options.scenario ||
      options.scenario === "all" ||
      site.scenarios.includes(options.scenario);
    const matchesStatus =
      !options.status || options.status === "all" || site.status === options.status;
    const matchesQuery =
      !query ||
      site.name.toLowerCase().includes(query) ||
      site.tags.some((tag) => tag.toLowerCase().includes(query)) ||
      site.summary.toLowerCase().includes(query);

    return matchesScenario && matchesStatus && matchesQuery;
  });

  const sort = options.sort ?? "score";
  return filtered.sort((a, b) => {
    if (sort === "latency") return a.latencyMs - b.latencyMs;
    if (sort === "success") return b.successRate - a.successRate;
    if (sort === "traffic") return b.monthlyRequests - a.monthlyRequests;
    return b.score - a.score;
  });
}

export function getSiteBySlug(slug: string) {
  return sites.find((site) => site.slug === slug);
}

export function getSiteModels(slug: string) {
  return models.filter((model) => model.siteSlugs.includes(slug));
}

export function getLatestNotices(limit?: number) {
  const sorted = [...notices].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return typeof limit === "number" ? sorted.slice(0, limit) : sorted;
}

export function getModelCatalog(options?: {
  scenario?: Scenario | "all";
  format?: string;
  query?: string;
}) {
  const query = options?.query?.trim().toLowerCase();
  return models.filter((model) => {
    const matchesScenario =
      !options?.scenario ||
      options.scenario === "all" ||
      model.scenarios.includes(options.scenario);
    const matchesFormat =
      !options?.format || options.format === "all" || model.format === options.format;
    const matchesQuery =
      !query ||
      model.name.toLowerCase().includes(query) ||
      model.provider.toLowerCase().includes(query) ||
      model.family.toLowerCase().includes(query);

    return matchesScenario && matchesFormat && matchesQuery;
  });
}

export function getRecommendations(
  scenario: Scenario,
  metric: RecommendationMetric,
) {
  return models
    .filter((model) => model.scenarios.includes(scenario))
    .map((model) => {
      const averagePrice = (model.inputPrice + model.outputPrice) / 2;
      const valueScore =
        model.quality * 0.42 +
        model.stability * 0.28 +
        model.speed * 0.18 +
        Math.max(0, 100 - averagePrice * 5) * 0.12;
      const cheapScore = 100 - averagePrice;
      const rankScore =
        metric === "quality"
          ? model.quality
          : metric === "stability"
            ? model.stability
            : metric === "cheap"
              ? cheapScore
              : valueScore;

      return {
        ...model,
        averagePrice,
        rankScore: Number(rankScore.toFixed(2)),
        availableSites: sites.filter((site) => model.siteSlugs.includes(site.slug)),
      };
    })
    .sort((a, b) => b.rankScore - a.rankScore)
    .slice(0, 5);
}

export function getSiteStats() {
  const stableCount = sites.filter((site) => site.status === "stable").length;
  const averageLatency =
    sites.reduce((total, site) => total + site.latencyMs, 0) / sites.length;
  const averageUptime =
    sites.reduce((total, site) => total + site.uptime, 0) / sites.length;

  return {
    siteCount: sites.length,
    modelCount: models.length,
    stableCount,
    averageLatency: Math.round(averageLatency),
    averageUptime,
  };
}
