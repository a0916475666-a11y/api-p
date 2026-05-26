import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function MetricCard({
  label,
  value,
  hint,
  icon,
  className,
}: {
  label: string;
  value: string;
  hint?: string;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("bg-card/78", className)}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-normal text-foreground">
              {value}
            </p>
          </div>
          {icon ? (
            <div className="flex size-9 items-center justify-center rounded-md border bg-muted text-primary">
              {icon}
            </div>
          ) : null}
        </div>
        {hint ? <p className="mt-3 text-xs text-muted-foreground">{hint}</p> : null}
      </CardContent>
    </Card>
  );
}
