import type { Metadata } from "next";
import { Mail, Send } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "联系",
};

export default function ContactPage() {
  return (
    <PageShell>
      <section className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Contact" title="联系" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="p-5">
              <Mail className="size-5 text-primary" />
              <h2 className="mt-4 font-semibold">站点收录</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                relay-lens@example.com
              </p>
              <Badge className="mt-4" variant="secondary">
                72 小时内处理
              </Badge>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <Send className="size-5 text-accent" />
              <h2 className="mt-4 font-semibold">商务合作</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                partners@example.com
              </p>
              <Badge className="mt-4" variant="info">
                独立评测优先
              </Badge>
            </CardContent>
          </Card>
        </div>
      </section>
    </PageShell>
  );
}
