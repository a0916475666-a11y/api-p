import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/page-shell";

export default function NotFound() {
  return (
    <PageShell>
      <section className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
        <p className="font-mono text-sm text-primary">404</p>
        <h1 className="mt-3 text-3xl font-semibold">页面不存在</h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
          这个入口没有对应页面，回到排行或测试器继续。
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/sites">站点排行</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/api-key-tester">Key 测试</Link>
          </Button>
        </div>
      </section>
    </PageShell>
  );
}
