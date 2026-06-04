import { RevenueTrend } from "@/components/charts/revenue-trend";
import { MetricCard } from "@/components/dashboard/metric-card";
import { dashboardTabs } from "@/components/dashboard/tabs";

const trend = [
  { period: "Jan", actual: 8200, expected: 9300 },
  { period: "Feb", actual: 9100, expected: 9800 },
  { period: "Mar", actual: 10400, expected: 10900 },
  { period: "Apr", actual: 9900, expected: 11600 },
  { period: "May", actual: 12150, expected: 12800 },
];

export default function DashboardPage() {
  return (
    <div className="page-frame">
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 16,
          marginBottom: 20,
        }}
      >
        <div>
          <p className="metric-label">Local MVP Foundation</p>
          <h1 style={{ margin: "8px 0 6px", fontSize: "2rem", letterSpacing: 0 }}>
            Monk Dashboard
          </h1>
          <p style={{ margin: 0, color: "var(--muted)", maxWidth: 720 }}>
            Financial intelligence, reconciliation, audience growth, and platform
            dependency tracking for a private local-first workflow.
          </p>
        </div>
        <span className="status-pill">Mock data only</span>
      </header>

      <nav
        className="panel"
        style={{
          display: "flex",
          gap: 8,
          overflowX: "auto",
          padding: 8,
          marginBottom: 16,
        }}
        aria-label="Dashboard tabs"
      >
        {dashboardTabs.map((tab) => (
          <span
            key={tab}
            className="status-pill"
            style={{
              background: tab === "Executive" ? "#ecfdf3" : "transparent",
              color: tab === "Executive" ? "var(--accent-strong)" : "var(--muted)",
            }}
          >
            {tab}
          </span>
        ))}
      </nav>

      <section className="dashboard-grid" aria-label="Executive metrics">
        <MetricCard
          label="Actual Revenue"
          value="$12,150"
          note="Recognized from payments and reconciled deposits, not payout transfers."
          tone="success"
        />
        <MetricCard
          label="Expected Revenue"
          value="$12,800"
          note="Includes platform-reported Patreon and Substack values awaiting bank match."
          tone="info"
        />
        <MetricCard
          label="Unreconciled"
          value="$650"
          note="Deposits and expected revenue that need review before final reporting."
          tone="warning"
        />
        <MetricCard
          label="Risk"
          value="42%"
          note="Largest platform revenue concentration in the mock sample period."
          tone="danger"
        />
      </section>

      <section className="panel" style={{ marginTop: 16, padding: 18 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            marginBottom: 12,
          }}
        >
          <div>
            <div className="metric-label">Revenue Recognition</div>
            <h2 style={{ margin: "6px 0 0", fontSize: "1.2rem", letterSpacing: 0 }}>
              Actual vs. expected
            </h2>
          </div>
          <span className="status-pill">Stripe payouts excluded</span>
        </div>
        <RevenueTrend data={trend} />
      </section>
    </div>
  );
}
