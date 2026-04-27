import { NavLink, Outlet } from "react-router-dom";
import { products } from "../data/products.js";
import Brand from "./Brand.jsx";

export default function DashboardLayout() {
  return (
    <div className="app-dashboard">
      <aside className="dashboard-sidebar">
        <Brand className="dashboard-brand" />
        <nav aria-label="Dashboard navigation">
          <NavLink to="/dashboard">Overview</NavLink>
          {products.map((product) => (
            <NavLink key={product.id} to={`/products/${product.slug}`}>
              {product.shortName}
            </NavLink>
          ))}
        </nav>
        <NavLink className="dashboard-demo-link" to="/contact">
          Request Demo
        </NavLink>
      </aside>
      <div className="dashboard-frame">
        <header className="dashboard-topbar">
          <div>
            <span className="eyebrow">Client dashboard</span>
            <h1>Operations Overview</h1>
          </div>
          <div className="dashboard-actions">
            <span>Live workspace</span>
            <NavLink className="button button-secondary" to="/">
              Website
            </NavLink>
          </div>
        </header>
        <Outlet />
      </div>
    </div>
  );
}
