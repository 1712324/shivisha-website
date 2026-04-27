import { Link, Navigate, useParams } from "react-router-dom";
import CheckMark from "../components/CheckMark.jsx";
import DashboardPreview from "../components/DashboardPreview.jsx";
import PricingCards from "../components/PricingCards.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { featureCopy, products } from "../data/products.js";

export default function ProductPage() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return <Navigate to="/" replace />;
  }

  return (
    <main>
      <section className="product-hero section-shell">
        <div className="product-hero-grid">
          <div className="reveal">
            <span className="eyebrow">{product.eyebrow}</span>
            <h1>{product.name}</h1>
            <p>{product.description}</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/contact">
                Get Started
              </Link>
              <a className="button button-secondary" href="#pricing">
                View Pricing
              </a>
            </div>
          </div>
          <DashboardPreview product={product} />
        </div>
      </section>

      <section className="section-shell section-pad">
        <SectionHeading eyebrow="Features" title="Everything your team needs to manage daily work">
          {product.tagline}
        </SectionHeading>
        <div className="feature-grid">
          {product.features.map((feature, index) => (
            <article className="feature-card reveal" key={feature}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{feature}</h3>
              <p>{featureCopy[feature]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-pad soft-band">
        <div className="section-shell screenshot-section">
          <SectionHeading eyebrow="Screenshots" title="Clean interface preview for real operational workflows">
            Review a dashboard-style preview designed around the daily tasks this
            product helps your team manage.
          </SectionHeading>
          <DashboardPreview product={product} />
        </div>
      </section>

      <section id="pricing" className="section-shell section-pad">
        <SectionHeading eyebrow="Monthly pricing" title={`Choose the right ${product.shortName} plan`}>
          Start lean, upgrade as operations grow, and request custom modules when
          your business needs a specialized workflow.
        </SectionHeading>
        <PricingCards plans={product.pricing} />
      </section>

      <section className="section-pad contact-band">
        <div className="section-shell product-cta reveal">
          <span className="eyebrow">Book a demo</span>
          <h2>See how {product.shortName} can fit your business workflow.</h2>
          <Link className="button button-primary" to="/contact">
            Request Demo
          </Link>
        </div>
      </section>
    </main>
  );
}
