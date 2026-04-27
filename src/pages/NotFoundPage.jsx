import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="not-found section-shell">
      <span className="eyebrow">Page not found</span>
      <h1>That route is not available.</h1>
      <p>Return to the SHIVISHA portfolio or open the dashboard overview.</p>
      <div className="hero-actions">
        <Link className="button button-primary" to="/">
          Back Home
        </Link>
        <Link className="button button-secondary" to="/dashboard">
          View Dashboard
        </Link>
      </div>
    </main>
  );
}
