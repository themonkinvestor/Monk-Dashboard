export const dashboardTabs = [
  "Executive",
  "Revenue",
  "Subscribers",
  "Audience",
  "Content",
  "Funnel",
  "Product",
  "Financial",
  "Bank/Reconciliation",
  "Insights/Risks",
] as const;

export type DashboardTab = (typeof dashboardTabs)[number];
