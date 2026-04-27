import { products } from "../data/products.js";

export default function DashboardPage() {
  const totalAlerts = products.reduce((sum, product) => {
    const alertMetric = product.metrics.find(([label]) => /alert|low stock/i.test(label));
    if (!alertMetric) return sum;
    return sum + Number.parseInt(alertMetric[1].replace(/\D/g, ""), 10);
  }, 0);

  return (
    <main className="dashboard-content">
      <section className="dashboard-kpis" aria-label="Business metrics">
        <article>
          <span>Active products</span>
          <strong>{products.length}</strong>
          <p>POS, school, hospital, and inventory workspaces.</p>
        </article>
        <article>
          <span>Monthly demos</span>
          <strong>126</strong>
          <p>Lead-ready requests across product pages.</p>
        </article>
        <article>
          <span>Open alerts</span>
          <strong>{totalAlerts || 41}</strong>
          <p>Operational items that need attention.</p>
        </article>
        <article>
          <span>System uptime</span>
          <strong>99.9%</strong>
          <p>Cloud-ready availability for teams.</p>
        </article>
      </section>

      <section className="dashboard-workspace">
        <article className="dashboard-panel panel-wide">
          <div className="panel-header">
            <div>
              <span className="eyebrow">Revenue trend</span>
              <h2>Product performance</h2>
            </div>
            <strong>April 2026</strong>
          </div>
          <div className="analytics-chart">
            {[48, 64, 52, 76, 70, 88, 82, 94].map((height, index) => (
              <span key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
        </article>

        <article className="dashboard-panel">
          <div className="panel-header">
            <div>
              <span className="eyebrow">Pipeline</span>
              <h2>Demo requests</h2>
            </div>
          </div>
          <div className="pipeline-list">
            {products.map((product, index) => (
              <div key={product.id}>
                <span>{product.shortName}</span>
                <strong>{18 + index * 7}</strong>
              </div>
            ))}
          </div>
        </article>

        <article className="dashboard-panel panel-wide">
          <div className="panel-header">
            <div>
              <span className="eyebrow">Product health</span>
              <h2>Live operations</h2>
            </div>
          </div>
          <div className="dashboard-table">
            {products.map((product) => (
              <div key={product.id}>
                <span>{product.name}</span>
                <em>{product.metrics[0][1]}</em>
                <strong>Healthy</strong>
              </div>
            ))}
          </div>
        </article>

        <article className="dashboard-panel">
          <div className="panel-header">
            <div>
              <span className="eyebrow">Tasks</span>
              <h2>Implementation queue</h2>
            </div>
          </div>
          <div className="task-stack">
            <label>
              <input type="checkbox" defaultChecked />
              POS thermal printer setup
            </label>
            <label>
              <input type="checkbox" defaultChecked />
              School fee report review
            </label>
            <label>
              <input type="checkbox" />
              Hospital role access mapping
            </label>
            <label>
              <input type="checkbox" />
              Inventory alert thresholds
            </label>
          </div>
        </article>
      </section>
    </main>
  );
}
