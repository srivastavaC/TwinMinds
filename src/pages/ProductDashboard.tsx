import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { FeatureTable } from "@/components/dashboard/FeatureTable";
import { PlatformTable } from "@/components/dashboard/PlatformTable";
import { FunnelChart } from "@/components/dashboard/FunnelChart";
import { LineChartCard } from "@/components/dashboard/LineChartCard";
import {
  featureAdoption,
  platformBreakdown,
  activationMilestones,
  featureUsageTrend,
} from "@/data/mockData";

export default function ProductDashboard() {
  const totalPlatformUsers = platformBreakdown.reduce((sum, p) => sum + p.users, 0);
  const avgRecordingRate =
    platformBreakdown.reduce((sum, p) => sum + p.recording, 0) / platformBreakdown.length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Product Team Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Feature adoption, platform breakdown, and activation analysis
          </p>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard
            title="Total Platform Users"
            value={totalPlatformUsers}
            change={9.8}
            trend="up"
          />
          <MetricCard
            title="Avg Recording Rate"
            value={Math.round(avgRecordingRate)}
            suffix="%"
            change={2.1}
            trend="up"
          />
          <MetricCard
            title="Summary Adoption"
            value={78}
            suffix="%"
            change={5.3}
            trend="up"
          />
          <MetricCard
            title="Activation Rate"
            value={70}
            suffix="%"
            change={4.2}
            trend="up"
          />
        </div>

        {/* Feature & Platform */}
        <div className="grid lg:grid-cols-2 gap-6">
          <FeatureTable title="Feature Adoption Rates" data={featureAdoption} />
          <PlatformTable title="Platform Breakdown" data={platformBreakdown} />
        </div>

        {/* Activation Funnel */}
        <FunnelChart
          title="User Activation Milestones"
          data={activationMilestones.map((m) => ({
            stage: m.milestone,
            users: m.completed * 452, // Scale to realistic numbers
            rate: m.completed,
          }))}
        />

        {/* Feature Usage Trend */}
        <LineChartCard
          title="Daily Feature Usage"
          data={featureUsageTrend}
          dataKeys={[
            { key: "recording", color: "hsl(var(--chart-1))", name: "Recording" },
            { key: "summary", color: "hsl(var(--chart-2))", name: "Summary" },
            { key: "calendar", color: "hsl(var(--chart-3))", name: "Calendar Sync" },
          ]}
          xAxisKey="date"
        />
      </div>
    </DashboardLayout>
  );
}
