export default function DashboardPreview({ product, elevated = false }) {
  const metrics = product?.metrics || [
    ["Revenue", "INR 8.4L"],
    ["Active Users", "2,480"],
    ["Reports", "96%"]
  ];
  const chart = product?.chart || [42, 68, 54, 84, 76, 92];
  const rows = product?.rows || ["Inventory synced", "Invoices processed", "Demo requests"];
  const highlights = product?.highlights || ["Billing", "Inventory", "Reports"];
  const title = product ? `${product.shortName} Dashboard` : "Business Command Center";

  return (
    <div className={elevated ? "browser-card dashboard-preview reveal" : "mockup-window reveal"} aria-label={`${title} preview`}>
      <div className={elevated ? "browser-top" : "mockup-top"}>
        <span />
        <span />
        <span />
        {!elevated && <strong>{title}</strong>}
      </div>
      <div className={elevated ? "dashboard-layout" : "mockup-body"}>
        <aside className={elevated ? "" : "mockup-menu"}>
          <strong>{elevated ? "SHIVISHA" : title}</strong>
          {highlights.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </aside>
        <div className={elevated ? "dashboard-main" : "mockup-content"}>
          <div className={elevated ? "metric-strip" : "mock-metrics"}>
            {metrics.map(([label, value]) => (
              <div key={label}>
                <small>{label}</small>
                <b>{value}</b>
              </div>
            ))}
          </div>
          <div className={elevated ? "chart-panel" : "mock-chart"}>
            {chart.map((height, index) => (
              <span key={`${height}-${index}`} style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className={elevated ? "task-list" : "mock-table"}>
            {rows.map((row, index) => (
              <div key={row}>
                {elevated && <span />}
                <strong>{row}</strong>
                <em>{index % 2 === 0 ? "Updated" : "Pending"}</em>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
