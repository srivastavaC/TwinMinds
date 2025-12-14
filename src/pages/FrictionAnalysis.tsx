import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { FrictionCard } from "@/components/dashboard/FrictionCard";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, AlertCircle, CheckCircle } from "lucide-react";
import { frictionPoints } from "@/data/mockData";

export default function FrictionAnalysis() {
  const highImpact = frictionPoints.filter((f) => f.impact === "High").length;
  const mediumImpact = frictionPoints.filter((f) => f.impact === "Medium").length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Friction Point Analysis</h1>
          <p className="text-muted-foreground mt-1">
            Identified user experience issues and recommended fixes
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{highImpact}</p>
                <p className="text-sm text-muted-foreground">High Impact Issues</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-warning/10 flex items-center justify-center">
                <AlertCircle className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{mediumImpact}</p>
                <p className="text-sm text-muted-foreground">Medium Impact Issues</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{frictionPoints.length}</p>
                <p className="text-sm text-muted-foreground">Total Identified</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Friction Cards */}
        <div className="space-y-4">
          {frictionPoints.map((friction) => (
            <FrictionCard key={friction.id} friction={friction} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
