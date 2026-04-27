import { Link } from "react-router-dom";
import CheckMark from "./CheckMark.jsx";

export default function PricingCards({ plans, overview = false }) {
  return (
    <div className={overview ? "pricing-overview reveal" : "pricing-grid"}>
      {plans.map((plan) => (
        <article key={plan.plan} className={`pricing-card ${plan.popular ? "popular" : ""} reveal`}>
          {plan.popular && <span className="badge">Most Popular</span>}
          <h3>{plan.plan}</h3>
          <strong>{plan.price}</strong>
          <p>{plan.note}</p>
          {plan.features && (
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <CheckMark />
                  {feature}
                </li>
              ))}
            </ul>
          )}
          {!overview && (
            <Link className={`button ${plan.popular ? "button-primary" : "button-secondary"}`} to="/contact">
              Request Demo
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}
