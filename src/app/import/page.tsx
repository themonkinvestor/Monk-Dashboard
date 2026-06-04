const importTypes = [
  "Bank CSV",
  "Stripe export",
  "Patreon member CSV",
  "Substack subscriber CSV",
  "Meta audience snapshot",
];

export default function ImportPage() {
  return (
    <div className="page-frame">
      <header style={{ marginBottom: 20 }}>
        <p className="metric-label">Local Imports</p>
        <h1 style={{ margin: "8px 0 6px", fontSize: "2rem", letterSpacing: 0 }}>
          Import staging
        </h1>
        <p style={{ margin: 0, color: "var(--muted)", maxWidth: 720 }}>
          This MVP foundation stages CSV and connector imports locally before
          reconciliation, review, and metric calculation.
        </p>
      </header>

      <section className="dashboard-grid">
        {importTypes.map((type) => (
          <article
            key={type}
            className="panel"
            style={{ gridColumn: "span 4", minHeight: 120, padding: 18 }}
          >
            <div className="metric-label">{type}</div>
            <p className="metric-note">
              Parser and validation hooks are scaffolded for mock data first.
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
