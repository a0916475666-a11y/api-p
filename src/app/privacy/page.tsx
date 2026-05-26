import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "隐私说明",
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <section className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Privacy" title="隐私说明" />
        <div className="mt-8 space-y-5 rounded-lg border bg-card/82 p-6 text-sm leading-7 text-muted-foreground">
          <p>
            API Key 测试器只在浏览器内存中保存输入值，不写入本站 URL、localStorage
            或本站服务端。点击测试时，请求会直接发往你填写的 API Base。
          </p>
          <p>
            curl 预览使用环境变量占位展示 Key。若浏览器因 CORS 拦截请求，可在本地终端使用该命令验证。
          </p>
        </div>
      </section>
    </PageShell>
  );
}
