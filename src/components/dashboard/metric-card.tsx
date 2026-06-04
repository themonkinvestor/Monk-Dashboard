type MetricCardProps = {
  label: string;
  value: string;
  note: string;
  tone?: "neutral" | "success" | "warning" | "danger" | "info";
};

const toneColor: Record<NonNullable<MetricCardProps["tone"]>, string> = {
  neutral: "var(--foreground)",
  success: "var(--success)",
  warning: "var(--warning)",
  danger: "var(--danger)",
  info: "var(--info)",
};

export function MetricCard({
  label,
  value,
  note,
  tone = "neutral",
}: MetricCardProps) {
  return (
    <section className="panel metric" style={{ gridColumn: "span 3" }}>
      <div className="metric-label">{label}</div>
      <div className="metric-value" style={{ color: toneColor[tone] }}>
        {value}
      </div>
      <div className="metric-note">{note}</div>
    </section>
  );
}
