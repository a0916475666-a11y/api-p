"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Clipboard, Loader2, ShieldCheck, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { ProviderFormat } from "@/data/types";

type TestStatus = "idle" | "success" | "error";
type BuiltRequest = {
  url: string;
  headers: Record<string, string>;
  body: Record<string, unknown>;
};

const providers: Record<
  ProviderFormat,
  { label: string; defaultBaseUrl: string; defaultModel: string }
> = {
  "openai-chat": {
    label: "OpenAI Chat Completions",
    defaultBaseUrl: "https://api.openai.com",
    defaultModel: "gpt-4.1-mini",
  },
  "openai-responses": {
    label: "OpenAI Responses",
    defaultBaseUrl: "https://api.openai.com",
    defaultModel: "gpt-4.1-mini",
  },
  "anthropic-messages": {
    label: "Anthropic Messages",
    defaultBaseUrl: "https://api.anthropic.com",
    defaultModel: "claude-3-7-sonnet-latest",
  },
  "gemini-generate": {
    label: "Gemini generateContent",
    defaultBaseUrl: "https://generativelanguage.googleapis.com",
    defaultModel: "gemini-2.5-flash",
  },
};

export function ApiKeyTester() {
  const [format, setFormat] = useState<ProviderFormat>("openai-chat");
  const [baseUrl, setBaseUrl] = useState(providers["openai-chat"].defaultBaseUrl);
  const [model, setModel] = useState(providers["openai-chat"].defaultModel);
  const [apiKey, setApiKey] = useState("");
  const [prompt, setPrompt] = useState("Reply with one short sentence: relay ok.");
  const [maxTokens, setMaxTokens] = useState(64);
  const [status, setStatus] = useState<TestStatus>("idle");
  const [message, setMessage] = useState("等待测试");
  const [raw, setRaw] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const requestPreview = useMemo(
    () => buildRequest({ format, baseUrl, model, prompt, maxTokens, apiKey: "$API_KEY" }),
    [format, baseUrl, model, prompt, maxTokens],
  );

  const curl = useMemo(() => buildCurl(requestPreview), [requestPreview]);

  const onFormatChange = (nextFormat: ProviderFormat) => {
    setFormat(nextFormat);
    setBaseUrl(providers[nextFormat].defaultBaseUrl);
    setModel(providers[nextFormat].defaultModel);
    setStatus("idle");
    setMessage("等待测试");
    setRaw("");
  };

  const runTest = async () => {
    setLoading(true);
    setStatus("idle");
    setMessage("请求中");
    setRaw("");

    try {
      if (!apiKey.trim()) {
        throw new Error("请先填写 API Key。");
      }

      const request = buildRequest({
        format,
        baseUrl,
        model,
        prompt,
        maxTokens,
        apiKey,
      });
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 30000);

      const response = await fetch(request.url, {
        method: "POST",
        headers: request.headers,
        body: JSON.stringify(request.body),
        signal: controller.signal,
      });
      window.clearTimeout(timer);

      const text = await response.text();
      const parsed = parseMaybeJson(text);
      const extracted = extractOutput(format, parsed);

      setRaw(JSON.stringify(parsed, null, 2).slice(0, 6000));
      if (!response.ok) {
        setStatus("error");
        setMessage(`HTTP ${response.status}: ${response.statusText || "请求失败"}`);
        return;
      }

      setStatus("success");
      setMessage(extracted || "连通成功");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "浏览器无法完成请求。";
      setStatus("error");
      setMessage(
        errorMessage.includes("Failed to fetch")
          ? "浏览器请求被 CORS 或网络策略拦截，可使用 curl 验证。"
          : errorMessage,
      );
    } finally {
      setLoading(false);
    }
  };

  const copyCurl = async () => {
    await navigator.clipboard.writeText(curl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
      <Card>
        <CardHeader>
          <CardTitle>连通性测试</CardTitle>
          <CardDescription>
            Key 仅保存在当前页面内存，请求直接发往目标 API Base。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-xs text-muted-foreground">请求格式</span>
              <Select
                value={format}
                onChange={(event) => onFormatChange(event.target.value as ProviderFormat)}
              >
                {Object.entries(providers).map(([value, provider]) => (
                  <option key={value} value={value}>
                    {provider.label}
                  </option>
                ))}
              </Select>
            </label>
            <label className="space-y-2">
              <span className="text-xs text-muted-foreground">模型</span>
              <Input value={model} onChange={(event) => setModel(event.target.value)} />
            </label>
          </div>

          <label className="space-y-2 block">
            <span className="text-xs text-muted-foreground">API Base</span>
            <Input value={baseUrl} onChange={(event) => setBaseUrl(event.target.value)} />
          </label>

          <label className="space-y-2 block">
            <span className="text-xs text-muted-foreground">API Key</span>
            <Input
              value={apiKey}
              onChange={(event) => setApiKey(event.target.value)}
              placeholder="sk-..."
              type="password"
              autoComplete="off"
            />
          </label>

          <label className="space-y-2 block">
            <span className="text-xs text-muted-foreground">Prompt</span>
            <Textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} />
          </label>

          <label className="space-y-2 block">
            <span className="text-xs text-muted-foreground">输出上限</span>
            <Input
              value={maxTokens}
              min={16}
              max={2048}
              type="number"
              onChange={(event) => setMaxTokens(Number(event.target.value))}
            />
          </label>

          <Button className="w-full" onClick={runTest} disabled={loading}>
            {loading ? <Loader2 className="size-4 animate-spin" /> : <ShieldCheck />}
            开始测试
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardTitle>结果</CardTitle>
              <StatusPill status={status} />
            </div>
          </CardHeader>
          <CardContent>
            <p className="rounded-md border bg-muted p-3 text-sm leading-6 text-foreground">
              {message}
            </p>
            {raw ? (
              <pre className="mt-4 max-h-72 overflow-auto whitespace-pre-wrap break-all rounded-md border bg-black/30 p-3 text-xs leading-5 text-muted-foreground">
                {raw}
              </pre>
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardTitle>curl</CardTitle>
              <Button variant="outline" size="sm" onClick={copyCurl}>
                <Clipboard className="size-4" />
                {copied ? "已复制" : "复制"}
              </Button>
            </div>
            <CardDescription>命令使用环境变量占位，不在页面输出明文 Key。</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-all rounded-md border bg-black/30 p-3 text-xs leading-5 text-muted-foreground">
              {curl}
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: TestStatus }) {
  if (status === "success") {
    return (
      <Badge>
        <CheckCircle2 className="size-3.5" />
        成功
      </Badge>
    );
  }
  if (status === "error") {
    return (
      <Badge variant="danger">
        <XCircle className="size-3.5" />
        失败
      </Badge>
    );
  }
  return <Badge variant="secondary">待测试</Badge>;
}

function buildRequest(options: {
  format: ProviderFormat;
  baseUrl: string;
  model: string;
  prompt: string;
  maxTokens: number;
  apiKey: string;
}): BuiltRequest {
  const base = options.baseUrl.replace(/\/+$/, "");
  const addVersion = (path: string) =>
    /\/v\d+(\w+)?$/.test(base) ? `${base}${path}` : `${base}/v1${path}`;

  if (options.format === "anthropic-messages") {
    return {
      url: addVersion("/messages"),
      headers: {
        "content-type": "application/json",
        "x-api-key": options.apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: {
        model: options.model,
        max_tokens: options.maxTokens,
        messages: [{ role: "user", content: options.prompt }],
      },
    };
  }

  if (options.format === "openai-responses") {
    return {
      url: addVersion("/responses"),
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${options.apiKey}`,
      },
      body: {
        model: options.model,
        input: options.prompt,
        max_output_tokens: options.maxTokens,
      },
    };
  }

  if (options.format === "gemini-generate") {
    const geminiBase = /\/v1beta$/.test(base) ? base : `${base}/v1beta`;
    return {
      url: `${geminiBase}/models/${encodeURIComponent(options.model)}:generateContent`,
      headers: {
        "content-type": "application/json",
        "x-goog-api-key": options.apiKey,
      },
      body: {
        contents: [{ parts: [{ text: options.prompt }] }],
        generationConfig: { maxOutputTokens: options.maxTokens },
      },
    };
  }

  return {
    url: addVersion("/chat/completions"),
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${options.apiKey}`,
    },
    body: {
      model: options.model,
      messages: [{ role: "user", content: options.prompt }],
      max_tokens: options.maxTokens,
    },
  };
}

function buildCurl(request: ReturnType<typeof buildRequest>) {
  const headers = Object.entries(request.headers)
    .map(([key, value]) => `  -H ${shellQuote(`${key}: ${value}`)} \\`)
    .join("\n");

  return [
    `curl -sS ${shellQuote(request.url)} \\`,
    headers,
    `  -d ${shellQuote(JSON.stringify(request.body))}`,
  ].join("\n");
}

function shellQuote(value: string) {
  return `'${value.replace(/'/g, "'\\''")}'`;
}

function parseMaybeJson(text: string) {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return { text };
  }
}

function extractOutput(format: ProviderFormat, parsed: unknown) {
  if (!parsed || typeof parsed !== "object") return "";
  const data = parsed as Record<string, unknown>;

  if (format === "openai-chat") {
    const choices = data.choices as { message?: { content?: string } }[] | undefined;
    return choices?.[0]?.message?.content ?? "";
  }
  if (format === "openai-responses") {
    if (typeof data.output_text === "string") return data.output_text;
    const output = data.output as { content?: { text?: string }[] }[] | undefined;
    return output?.flatMap((item) => item.content ?? [])?.[0]?.text ?? "";
  }
  if (format === "anthropic-messages") {
    const content = data.content as { text?: string }[] | undefined;
    return content?.[0]?.text ?? "";
  }
  const candidates = data.candidates as
    | { content?: { parts?: { text?: string }[] } }[]
    | undefined;
  return candidates?.[0]?.content?.parts?.[0]?.text ?? "";
}
