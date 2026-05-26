import type { Metadata } from "next";
import { ApiKeyTester } from "@/components/api-key-tester";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "API Key 测试",
};

export default function ApiKeyTesterPage() {
  return (
    <PageShell>
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Tester" title="API Key 连通性测试">
          <p>支持 OpenAI、Anthropic 和 Gemini 常见请求格式。</p>
        </SectionHeading>
        <div className="mt-8">
          <ApiKeyTester />
        </div>
      </section>
    </PageShell>
  );
}
