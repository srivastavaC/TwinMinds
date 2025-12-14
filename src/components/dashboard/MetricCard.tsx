import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  trend?: "up" | "down";
  suffix?: string;
  prefix?: string;
  className?: string;
}

export function MetricCard({
  title,
  value,
  change,
  trend,
  suffix = "",
  prefix = "",
  className,
}: MetricCardProps) {
  const isPositive = trend === "up";
  const showTrend = change !== undefined && trend !== undefined;

  return (
    <Card className={cn("bg-card", className)}>
      <CardContent className="p-4">
        <p className="text-sm text-muted-foreground mb-1">{title}</p>
        <div className="flex items-end justify-between">
          <p className="text-2xl font-semibold text-foreground">
            {prefix}{typeof value === "number" ? value.toLocaleString() : value}{suffix}
          </p>
          {showTrend && (
            <div
              className={cn(
                "flex items-center gap-1 text-sm font-medium",
                isPositive ? "text-success" : "text-destructive"
              )}
            >
              {isPositive ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>{Math.abs(change)}%</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
