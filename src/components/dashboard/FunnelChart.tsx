import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface FunnelStep {
  stage: string;
  users: number;
  rate: number;
}

interface FunnelChartProps {
  title: string;
  data: FunnelStep[];
}

export function FunnelChart({ title, data }: FunnelChartProps) {
  const maxUsers = data[0]?.users || 1;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {data.map((step, index) => {
            const widthPercent = (step.users / maxUsers) * 100;
            const isFirst = index === 0;
            const prevRate = index > 0 ? data[index - 1].rate : 100;
            const conversionFromPrev = isFirst ? 100 : Math.round((step.users / data[index - 1].users) * 100);

            return (
              <div key={step.stage} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{step.stage}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-medium">{step.users.toLocaleString()}</span>
                    {!isFirst && (
                      <span className={cn(
                        "text-xs px-1.5 py-0.5 rounded",
                        conversionFromPrev >= 70 ? "bg-success/10 text-success" :
                        conversionFromPrev >= 50 ? "bg-warning/10 text-warning" :
                        "bg-destructive/10 text-destructive"
                      )}>
                        {conversionFromPrev}%
                      </span>
                    )}
                  </div>
                </div>
                <div className="h-8 bg-muted rounded overflow-hidden">
                  <div
                    className="h-full bg-primary/80 rounded transition-all duration-500 flex items-center justify-end pr-2"
                    style={{ width: `${widthPercent}%` }}
                  >
                    {widthPercent > 20 && (
                      <span className="text-xs font-medium text-primary-foreground">
                        {Math.round(widthPercent)}%
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
