import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface Feature {
  feature: string;
  adoption: number;
  trend: number;
}

interface FeatureTableProps {
  title: string;
  data: Feature[];
}

export function FeatureTable({ title, data }: FeatureTableProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((item) => (
            <div key={item.feature} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{item.feature}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold">{item.adoption}%</span>
                  <div
                    className={cn(
                      "flex items-center gap-0.5 text-xs font-medium",
                      item.trend >= 0 ? "text-success" : "text-destructive"
                    )}
                  >
                    {item.trend >= 0 ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    <span>{Math.abs(item.trend)}%</span>
                  </div>
                </div>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${item.adoption}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
