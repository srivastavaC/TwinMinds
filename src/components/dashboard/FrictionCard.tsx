import { AlertTriangle, AlertCircle, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface FrictionPoint {
  id: number;
  title: string;
  description: string;
  impact: string;
  affectedUsers: string;
  metric: string;
  recommendation: string;
  category: string;
}

interface FrictionCardProps {
  friction: FrictionPoint;
}

function getImpactStyles(impact: string) {
  switch (impact) {
    case "High":
      return {
        icon: AlertTriangle,
        iconClass: "text-destructive",
        badgeClass: "bg-destructive/10 text-destructive border-destructive/20",
      };
    case "Medium":
      return {
        icon: AlertCircle,
        iconClass: "text-warning",
        badgeClass: "bg-warning/10 text-warning border-warning/20",
      };
    default:
      return {
        icon: Info,
        iconClass: "text-info",
        badgeClass: "bg-info/10 text-info border-info/20",
      };
  }
}

export function FrictionCard({ friction }: FrictionCardProps) {
  const styles = getImpactStyles(friction.impact);
  const Icon = styles.icon;

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <Icon className={cn("h-5 w-5", styles.iconClass)} />
            <CardTitle className="text-base font-medium">{friction.title}</CardTitle>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="text-xs">
              {friction.category}
            </Badge>
            <Badge variant="outline" className={cn("text-xs", styles.badgeClass)}>
              {friction.impact} Impact
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{friction.description}</p>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">Affected Users</p>
            <p className="text-sm font-semibold">{friction.affectedUsers}</p>
          </div>
          <div className="p-3 bg-muted/50 rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">Key Metric</p>
            <p className="text-sm font-semibold">{friction.metric}</p>
          </div>
        </div>

        <div className="p-3 bg-success/5 border border-success/20 rounded-lg">
          <p className="text-xs text-success font-medium mb-1">Recommendation</p>
          <p className="text-sm text-foreground">{friction.recommendation}</p>
        </div>
      </CardContent>
    </Card>
  );
}
