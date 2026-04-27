import { Link } from "react-router-dom";
import PricingCards from "../components/PricingCards.jsx";
import ProductCard from "../components/ProductCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { products, testimonials } from "../data/products.js";

const pricingOverview = [
  {
    plan: "Basic",
    price: "From INR 999/mo",
    note: "For small teams starting with a focused workflow."
  },
  {
    plan: "Standard",
    price: "From INR 1,999/mo",
    note: "For businesses that need complete daily operations.",
    popular: true
  },
  {
    plan: "Premium",
    price: "From INR 3,499/mo",
    note: "For multi-location teams and advanced reporting."
  }
];

const values = [
  ["01", "Implementation support", "Guided setup, product training, and workflow mapping."],
  ["02", "Custom modules", "Extend each system around your business rules."],
  ["03", "Actionable reports", "Track sales, stock, fees, patients, and performance."],
  ["04", "Responsive access", "Use the software across desktop, tablet, and mobile."]
];

export default function HomePage() {
  return (
    <main>
      <section className="hero hero-centered">
        <div className="hero-copy hero-copy-centered section-shell reveal">
          <h1>Smart Software Solutions for Modern Businesses</h1>
          <p>
            SHIVISHA Software Solutions provides SaaS-based management systems
            that simplify billing, operations, reporting, and day-to-day
            business workflows.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/contact">
              Get Started
            </Link>
            <Link className="button button-secondary" to="/contact">
              Request Demo
            </Link>
          </div>
        </div>
      </section>

      <section id="services" className="section-shell section-pad">
        <SectionHeading eyebrow="Product suite" title="SaaS products built for practical business operations">
          Choose a ready-to-deploy system, customize the workflow, and start
          managing daily operations with cleaner data and faster decisions.
        </SectionHeading>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section-pad soft-band">
        <div className="section-shell split-section">
          <div className="reveal">
            <span className="eyebrow">Why SHIVISHA</span>
            <h2>Focused software for teams that need clarity, speed, and control</h2>
            <p>
              We design management systems for businesses that want reliable
              workflows without complex onboarding. Every product is structured
              around the operations your team already understands, then upgraded
              with cloud-based access, reporting, and automation.
            </p>
          </div>
          <div className="value-grid reveal">
            {values.map(([number, title, copy]) => (
              <div key={number}>
                <b>{number}</b>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="section-shell section-pad">
        <SectionHeading eyebrow="Pricing" title="Monthly plans for every product">
          Each SHIVISHA product includes Basic, Standard, and Premium plans,
          with the Standard plan highlighted for growing teams.
        </SectionHeading>
        <PricingCards plans={pricingOverview} overview />
      </section>

      <section id="about" className="section-pad soft-band">
        <div className="section-shell about-grid">
          <div className="reveal">
            <span className="eyebrow">About us</span>
            <h2>Software partner for growing Indian businesses</h2>
          </div>
          <div className="reveal">
            <p>
              SHIVISHA Software Solutions builds modern SaaS systems for retail
              stores, schools, hospitals, and inventory-led businesses. Our goal
              is to make daily management simpler, faster, and more transparent
              through dependable software and practical support.
            </p>
            <div className="about-stats">
              <div>
                <strong>4</strong>
                <span>Core products</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Cloud access</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Business-focused</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="section-shell section-pad">
        <SectionHeading eyebrow="Testimonials" title="Trusted by teams that value simple, dependable systems" />
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <figure key={item.name} className="testimonial-card reveal">
              <blockquote>{item.quote}</blockquote>
              <figcaption>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

    </main>
  );
}
