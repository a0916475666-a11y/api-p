import Link from "next/link";

export function AppFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p>Relay Lens © 2026. 独立中转站导航与测试工具。</p>
        <div className="flex flex-wrap gap-4">
          <Link className="hover:text-foreground" href="/terms">
            服务条款
          </Link>
          <Link className="hover:text-foreground" href="/privacy">
            隐私说明
          </Link>
          <Link className="hover:text-foreground" href="/contact">
            联系
          </Link>
        </div>
      </div>
    </footer>
  );
}
