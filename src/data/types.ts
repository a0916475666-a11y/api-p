export type Scenario = "chat" | "code" | "image" | "video";

export type ScenarioLabel = "Chat" | "Code" | "Image" | "Video";

export type SiteStatus = "stable" | "watch" | "limited";

export type ProviderFormat =
  | "openai-chat"
  | "openai-responses"
  | "anthropic-messages"
  | "gemini-generate";

export type RecommendationMetric =
  | "quality"
  | "value"
  | "cheap"
  | "stability";

export interface Site {
  id: string;
  slug: string;
  name: string;
  baseUrl: string;
  category: "综合中转" | "模型专线" | "海外直连" | "企业网关";
  status: SiteStatus;
  score: number;
  uptime: number;
  successRate: number;
  latencyMs: number;
  monthlyRequests: number;
  trialCredit: string;
  billing: "按量计费" | "预充值" | "订阅套餐";
  priceLevel: "低" | "中" | "高";
  lastChecked: string;
  scenarios: Scenario[];
  formats: ProviderFormat[];
  featuredModels: string[];
  tags: string[];
  summary: string;
  strengths: string[];
  risks: string[];
}

export interface Model {
  id: string;
  name: string;
  provider: string;
  family: string;
  scenarios: Scenario[];
  format: ProviderFormat;
  contextWindow: number;
  inputPrice: number;
  outputPrice: number;
  quality: number;
  speed: number;
  stability: number;
  siteSlugs: string[];
  notes: string;
}

export interface LeaderboardEntry extends Site {
  rank: number;
  healthLabel: "优秀" | "良好" | "观察";
}

export interface Notice {
  id: string;
  title: string;
  siteSlug: string;
  type: "维护" | "降价" | "新增模型" | "风控提示";
  publishedAt: string;
  severity: "low" | "medium" | "high";
  summary: string;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  summary: string;
}
