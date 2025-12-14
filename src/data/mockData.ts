// Dashboard Mock Data

// CEO Dashboard Data
export const kpiData = {
  dau: { value: 12450, change: 8.2, trend: "up" as const },
  mau: { value: 45200, change: 12.5, trend: "up" as const },
  dauMauRatio: { value: 27.5, change: 2.1, trend: "up" as const },
  recordingCompletion: { value: 78.3, change: -1.2, trend: "down" as const },
  d1Retention: { value: 42.5, change: 3.2, trend: "up" as const },
  d7Retention: { value: 28.1, change: 1.8, trend: "up" as const },
  d30Retention: { value: 15.4, change: -0.5, trend: "down" as const },
  arpu: { value: 4.82, change: 5.3, trend: "up" as const },
  mrr: { value: 217800, change: 11.2, trend: "up" as const },
};

export const dailyActiveUsers = [
  { date: "Nov 14", users: 10200 },
  { date: "Nov 15", users: 10450 },
  { date: "Nov 16", users: 9800 },
  { date: "Nov 17", users: 8500 },
  { date: "Nov 18", users: 8200 },
  { date: "Nov 19", users: 10800 },
  { date: "Nov 20", users: 11200 },
  { date: "Nov 21", users: 11500 },
  { date: "Nov 22", users: 11800 },
  { date: "Nov 23", users: 10500 },
  { date: "Nov 24", users: 9200 },
  { date: "Nov 25", users: 8800 },
  { date: "Nov 26", users: 11900 },
  { date: "Nov 27", users: 12100 },
  { date: "Nov 28", users: 12300 },
  { date: "Nov 29", users: 12450 },
];

export const retentionTrend = [
  { date: "Oct W1", d1: 38, d7: 24, d30: 12 },
  { date: "Oct W2", d1: 39, d7: 25, d30: 13 },
  { date: "Oct W3", d1: 40, d7: 26, d30: 14 },
  { date: "Oct W4", d1: 41, d7: 27, d30: 14.5 },
  { date: "Nov W1", d1: 41.5, d7: 27.5, d30: 15 },
  { date: "Nov W2", d1: 42, d7: 28, d30: 15.2 },
  { date: "Nov W3", d1: 42.5, d7: 28.1, d30: 15.4 },
];

// Growth Marketing Dashboard Data
export const acquisitionChannels = [
  { name: "Organic Search", users: 18500, cac: 0, color: "hsl(var(--chart-2))" },
  { name: "App Store", users: 12300, cac: 0, color: "hsl(var(--chart-1))" },
  { name: "Paid Social", users: 8200, cac: 12.5, color: "hsl(var(--chart-3))" },
  { name: "Referral", users: 4100, cac: 3.2, color: "hsl(var(--chart-4))" },
  { name: "Content Marketing", users: 1800, cac: 8.4, color: "hsl(var(--chart-5))" },
  { name: "Influencer", users: 300, cac: 25.0, color: "hsl(var(--chart-6))" },
];

export const cohortRetention = [
  { cohort: "Oct W1", w0: 100, w1: 42, w2: 35, w3: 30, w4: 26 },
  { cohort: "Oct W2", w0: 100, w1: 44, w2: 36, w3: 31, w4: 27 },
  { cohort: "Oct W3", w0: 100, w1: 43, w2: 37, w3: 32, w4: 28 },
  { cohort: "Oct W4", w0: 100, w1: 45, w2: 38, w3: 33, w4: null },
  { cohort: "Nov W1", w0: 100, w1: 46, w2: 39, w3: null, w4: null },
  { cohort: "Nov W2", w0: 100, w1: 47, w2: null, w3: null, w4: null },
  { cohort: "Nov W3", w0: 100, w1: null, w2: null, w3: null, w4: null },
];

export const funnelData = [
  { stage: "App Store Visit", users: 85000, rate: 100 },
  { stage: "Install", users: 45200, rate: 53.2 },
  { stage: "Signup Complete", users: 38420, rate: 85 },
  { stage: "First Recording", users: 26894, rate: 70 },
  { stage: "Summary Used", users: 18826, rate: 70 },
  { stage: "Day 7 Return", users: 10354, rate: 55 },
];

export const channelTrend = [
  { date: "Oct W1", organic: 4200, paid: 1800, referral: 800 },
  { date: "Oct W2", organic: 4400, paid: 1900, referral: 850 },
  { date: "Oct W3", organic: 4600, paid: 2000, referral: 900 },
  { date: "Oct W4", organic: 4800, paid: 2100, referral: 950 },
  { date: "Nov W1", organic: 5000, paid: 2200, referral: 1000 },
  { date: "Nov W2", organic: 5200, paid: 2100, referral: 1050 },
  { date: "Nov W3", organic: 5400, paid: 2000, referral: 1100 },
];

// Product Dashboard Data
export const featureAdoption = [
  { feature: "Meeting Recording", adoption: 92, trend: 2.1 },
  { feature: "Summary", adoption: 78, trend: 5.3 },
  { feature: "Calendar Sync", adoption: 45, trend: 8.2 },
  { feature: "Action Items", adoption: 38, trend: 12.5 },
  { feature: "Share Notes", adoption: 24, trend: -1.2 },
  { feature: "Team Workspace", adoption: 12, trend: 15.8 },
];

export const platformBreakdown = [
  { platform: "iOS", users: 22100, sessions: 3.2, recording: 82 },
  { platform: "Android", users: 15800, sessions: 2.8, recording: 75 },
  { platform: "Chrome Ext", users: 7300, sessions: 4.5, recording: 91 },
];

export const activationMilestones = [
  { milestone: "Account Created", completed: 100, dropoff: 0 },
  { milestone: "Profile Setup", completed: 92, dropoff: 8 },
  { milestone: "First Recording", completed: 70, dropoff: 22 },
  { milestone: "Viewed Summary", completed: 55, dropoff: 15 },
  { milestone: "Shared a Note", completed: 28, dropoff: 27 },
  { milestone: "Invited Team", completed: 12, dropoff: 16 },
];

export const featureUsageTrend = [
  { date: "Nov 14", recording: 8500, summary: 6200, calendar: 3800 },
  { date: "Nov 15", recording: 8700, summary: 6400, calendar: 3900 },
  { date: "Nov 16", recording: 8200, summary: 6100, calendar: 3700 },
  { date: "Nov 17", recording: 7100, summary: 5200, calendar: 3200 },
  { date: "Nov 18", recording: 6800, summary: 5000, calendar: 3000 },
  { date: "Nov 19", recording: 9000, summary: 6800, calendar: 4100 },
  { date: "Nov 20", recording: 9300, summary: 7100, calendar: 4300 },
  { date: "Nov 21", recording: 9500, summary: 7300, calendar: 4400 },
  { date: "Nov 22", recording: 9800, summary: 7500, calendar: 4500 },
  { date: "Nov 23", recording: 8800, summary: 6700, calendar: 4000 },
  { date: "Nov 24", recording: 7600, summary: 5800, calendar: 3500 },
  { date: "Nov 25", recording: 7200, summary: 5500, calendar: 3300 },
  { date: "Nov 26", recording: 9900, summary: 7600, calendar: 4600 },
  { date: "Nov 27", recording: 10100, summary: 7800, calendar: 4700 },
];

// Friction Points Data
export const frictionPoints = [
  {
    id: 1,
    title: "Complex Onboarding Flow",
    description: "30% of users drop off during the 5-step onboarding process before completing their first recording.",
    impact: "High",
    affectedUsers: "~11,500 users/month",
    metric: "30% drop-off rate",
    recommendation: "Simplify onboarding to 3 steps with optional advanced setup later. Add skip option with in-app prompts.",
    category: "Onboarding",
  },
  {
    id: 2,
    title: "Permission Request Timing",
    description: "Microphone permission requests shown immediately after install cause 22% of users to abandon setup.",
    impact: "High",
    affectedUsers: "~9,900 users/month",
    metric: "22% abandon rate",
    recommendation: "Delay permission request until user initiates first recording. Show contextual explanation of why permission is needed.",
    category: "Permissions",
  },
  {
    id: 3,
    title: "Summary Loading Time",
    description: "Average 8-second wait for summary generation leads to 15% of users navigating away before viewing.",
    impact: "Medium",
    affectedUsers: "~2,800 users/month",
    metric: "8s avg wait time",
    recommendation: "Add streaming summary display, show partial results immediately. Implement background processing with push notification.",
    category: "Performance",
  },
  {
    id: 4,
    title: "Calendar Integration Failure",
    description: "18% of calendar sync attempts fail silently, leaving users confused about meeting detection.",
    impact: "Medium",
    affectedUsers: "~2,100 users/month",
    metric: "18% failure rate",
    recommendation: "Add clear error messages with retry option. Implement sync status indicator and manual meeting add fallback.",
    category: "Integration",
  },
  {
    id: 5,
    title: "Share Flow Complexity",
    description: "Only 28% of users who view summaries share them. Current flow requires 4 taps and account creation for recipients.",
    impact: "Medium",
    affectedUsers: "~5,300 potential shares/month",
    metric: "72% share abandonment",
    recommendation: "Add one-tap share with public link option. Allow guest viewing without account. Add share prompts after summary.",
    category: "Engagement",
  },
];

// Health Score Calculation
export const healthScore = {
  overall: 72,
  breakdown: {
    growth: 78,
    engagement: 71,
    retention: 68,
    monetization: 75,
  },
};
