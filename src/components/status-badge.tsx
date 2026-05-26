import { Badge } from "@/components/ui/badge";
import type { SiteStatus } from "@/data/types";

const statusCopy: Record<SiteStatus, string> = {
  stable: "稳定",
  watch: "观察",
  limited: "限速",
};

const statusVariant: Record<SiteStatus, "default" | "warning" | "danger"> = {
  stable: "default",
  watch: "warning",
  limited: "danger",
};

export function StatusBadge({ status }: { status: SiteStatus }) {
  return <Badge variant={statusVariant[status]}>{statusCopy[status]}</Badge>;
}
