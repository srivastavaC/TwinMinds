import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { HealthScore } from "@/components/dashboard/HealthScore";
import { LineChartCard } from "@/components/dashboard/LineChartCard";
import {
  kpiData,
  dailyActiveUsers,
  retentionTrend,
  healthScore,
} from "@/data/mockData";

export default function CEODashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">CEO Daily Health Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Key metrics and trends for executive decision-making
          </p>
        </div>

        {/* Top KPI Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <MetricCard
            title="Daily Active Users"
            value={kpiData.dau.value}
            change={kpiData.dau.change}
            trend={kpiData.dau.trend}
          />
          <MetricCard
            title="Monthly Active Users"
            value={kpiData.mau.value}
            change={kpiData.mau.change}
            trend={kpiData.mau.trend}
          />
          <MetricCard
            title="DAU/MAU Ratio"
            value={kpiData.dauMauRatio.value}
            suffix="%"
            change={kpiData.dauMauRatio.change}
            trend={kpiData.dauMauRatio.trend}
          />
          <MetricCard
            title="Recording Completion"
            value={kpiData.recordingCompletion.value}
            suffix="%"
            change={kpiData.recordingCompletion.change}
            trend={kpiData.recordingCompletion.trend}
          />
          <MetricCard
            title="ARPU"
            value={kpiData.arpu.value}
            prefix="$"
            change={kpiData.arpu.change}
            trend={kpiData.arpu.trend}
          />
        </div>

        {/* Retention Metrics */}
        <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
          <MetricCard
            title="D1 Retention"
            value={kpiData.d1Retention.value}
            suffix="%"
            change={kpiData.d1Retention.change}
            trend={kpiData.d1Retention.trend}
          />
          <MetricCard
            title="D7 Retention"
            value={kpiData.d7Retention.value}
            suffix="%"
            change={kpiData.d7Retention.change}
            trend={kpiData.d7Retention.trend}
          />
          <MetricCard
            title="D30 Retention"
            value={kpiData.d30Retention.value}
            suffix="%"
            change={kpiData.d30Retention.change}
            trend={kpiData.d30Retention.trend}
          />
          <MetricCard
            title="MRR"
            value={`$${(kpiData.mrr.value / 1000).toFixed(0)}K`}
            change={kpiData.mrr.change}
            trend={kpiData.mrr.trend}
          />
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <LineChartCard
              title="Daily Active Users (30 Days)"
              data={dailyActiveUsers}
              dataKeys={[
                { key: "users", color: "hsl(var(--chart-1))", name: "DAU" },
              ]}
              xAxisKey="date"
            />
          </div>
          <HealthScore overall={healthScore.overall} breakdown={healthScore.breakdown} />
        </div>

        {/* Retention Trend */}
        <LineChartCard
          title="Retention Trend by Cohort Week"
          data={retentionTrend}
          dataKeys={[
            { key: "d1", color: "hsl(var(--chart-1))", name: "D1 Retention" },
            { key: "d7", color: "hsl(var(--chart-2))", name: "D7 Retention" },
            { key: "d30", color: "hsl(var(--chart-3))", name: "D30 Retention" },
          ]}
          xAxisKey="date"
        />
      </div>
    </DashboardLayout>
  );
}
