"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, FlaskConical, Menu, Route, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/sites", label: "站点排行" },
  { href: "/models", label: "模型目录" },
  { href: "/model-select", label: "模型择优" },
  { href: "/api-key-tester", label: "Key 测试" },
  { href: "/relay-notices", label: "公告" },
];

export function AppHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/86 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="focus-ring flex items-center gap-3 rounded-md"
          onClick={() => setOpen(false)}
        >
          <span className="flex size-9 items-center justify-center rounded-md border border-primary/30 bg-primary/12 text-primary">
            <Route className="size-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold leading-4 text-foreground">
              Relay Lens
            </span>
            <span className="block text-xs leading-4 text-muted-foreground">
              AI 网关导航
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "focus-ring rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  active && "bg-muted text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="outline" size="sm">
            <Link href="/sites">
              <Activity className="size-4" />
              看排行
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/api-key-tester">
              <FlaskConical className="size-4" />
              测连通
            </Link>
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={open ? "关闭导航" : "打开导航"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {open ? (
        <div className="border-t bg-background md:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1 px-4 py-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring rounded-md px-3 py-3 text-sm text-foreground hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
