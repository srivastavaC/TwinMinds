import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { BarChartCard } from "@/components/dashboard/BarChartCard";
import { LineChartCard } from "@/components/dashboard/LineChartCard";
import { FunnelChart } from "@/components/dashboard/FunnelChart";
import { CohortTable } from "@/components/dashboard/CohortTable";
import {
  acquisitionChannels,
  funnelData,
  cohortRetention,
  channelTrend,
} from "@/data/mockData";

export default function GrowthDashboard() {
  const totalUsers = acquisitionChannels.reduce((sum, ch) => sum + ch.users, 0);
  const avgCAC = acquisitionChannels
    .filter((ch) => ch.cac > 0)
    .reduce((sum, ch, _, arr) => sum + ch.cac / arr.length, 0);
  const organicPercent = Math.round(
    ((acquisitionChannels[0].users + acquisitionChannels[1].users) / totalUsers) * 100
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Growth Marketing Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Acquisition channels, cohort analysis, and conversion funnels
          </p>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard
            title="Total Users Acquired"
            value={totalUsers}
            change={15.2}
            trend="up"
          />
          <MetricCard
            title="Avg. CAC (Paid)"
            value={avgCAC.toFixed(2)}
            prefix="$"
            change={-8.5}
            trend="up"
          />
          <MetricCard
            title="Organic Rate"
            value={organicPercent}
            suffix="%"
            change={3.2}
            trend="up"
          />
          <MetricCard
            title="Install → Activation"
            value={70}
            suffix="%"
            change={5.1}
            trend="up"
          />
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          <BarChartCard
            title="Users by Acquisition Channel"
            data={acquisitionChannels}
            dataKey="users"
            xAxisKey="name"
          />
          <FunnelChart title="User Conversion Funnel" data={funnelData} />
        </div>

        {/* Channel Trend */}
        <LineChartCard
          title="Weekly Acquisition by Channel"
          data={channelTrend}
          dataKeys={[
            { key: "organic", color: "hsl(var(--chart-2))", name: "Organic" },
            { key: "paid", color: "hsl(var(--chart-3))", name: "Paid" },
            { key: "referral", color: "hsl(var(--chart-4))", name: "Referral" },
          ]}
          xAxisKey="date"
        />

        {/* Cohort Retention */}
        <CohortTable title="Cohort Retention Heatmap" data={cohortRetention} />
      </div>
    </DashboardLayout>
  );
}
