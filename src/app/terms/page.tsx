import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "服务条款",
};

export default function TermsPage() {
  return (
    <PageShell>
      <StaticPage title="服务条款" eyebrow="Terms">
        <p>
          Relay Lens 提供中转站信息整理、模型价格参考和本地浏览器测试工具。页面中的排行和价格为
          MVP 示例数据，正式使用前应以对应服务商公告、账单和接口响应为准。
        </p>
        <p>
          用户应自行确认接口调用、账号使用、数据传输和模型输出符合所在地区法律法规及服务商政策。
        </p>
      </StaticPage>
    </PageShell>
  );
}

function StaticPage({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeading eyebrow={eyebrow} title={title} />
      <div className="mt-8 space-y-5 rounded-lg border bg-card/82 p-6 text-sm leading-7 text-muted-foreground">
        {children}
      </div>
    </section>
  );
}
