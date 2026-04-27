(function () {
  const data = window.ShivishaData;
  const root = document.body.dataset.root || ".";
  const page = document.body.dataset.page || "home";
  const productId = document.body.dataset.product;

  const byId = (id) => document.getElementById(id);
  const pathFromRoot = (path) => (root === "." ? path.replace(/^\.\//, "") : `${root}/${path.replace(/^\.\//, "")}`);
  const productHref = (product) => pathFromRoot(`products/${product.slug}`);
  const homeHref = (hash) => `${pathFromRoot("index.html")}${hash || ""}`;

  function iconMark() {
    return '<span class="check-mark" aria-hidden="true"></span>';
  }

  function renderHeader() {
    const header = byId("site-header");
    if (!header) return;

    header.innerHTML = `
      <div class="nav-shell">
        <a class="brand" href="${homeHref("")}" aria-label="SHIVISHA Software Solutions home">
          <span class="brand-mark">S</span>
          <span>
            <strong>SHIVISHA</strong>
            <small>Software Solutions</small>
          </span>
        </a>
        <button class="nav-toggle" type="button" aria-label="Open navigation" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>
        <nav class="nav-links" aria-label="Primary navigation">
          <a href="${homeHref("")}" ${page === "home" ? 'aria-current="page"' : ""}>Home</a>
          <a href="${homeHref("#services")}">Services</a>
          <a href="${homeHref("#pricing")}">Pricing</a>
          <a href="${homeHref("#about")}">About</a>
          <a href="/contact">Contact</a>
          <a class="nav-cta" href="/contact">Request Demo</a>
        </nav>
      </div>
    `;

    const toggle = header.querySelector(".nav-toggle");
    const nav = header.querySelector(".nav-links");
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  function renderFooter() {
    const footer = byId("site-footer");
    if (!footer) return;

    const productLinks = data.products
      .map((product) => `<a href="${productHref(product)}">${product.shortName}</a>`)
      .join("");

    footer.innerHTML = `
      <div class="section-shell footer-grid">
        <div>
          <a class="brand footer-brand" href="${homeHref("")}">
            <span class="brand-mark">S</span>
            <span>
              <strong>SHIVISHA</strong>
              <small>Software Solutions</small>
            </span>
          </a>
          <p>
            SaaS-based management systems for retail, education, healthcare,
            and inventory-led businesses.
          </p>
        </div>
        <div>
          <h3>Products</h3>
          ${productLinks}
        </div>
        <div>
          <h3>Company</h3>
          <a href="${homeHref("#about")}">About</a>
          <a href="${homeHref("#testimonials")}">Testimonials</a>
          <a href="/contact">Contact</a>
        </div>
        <div>
          <h3>Contact</h3>
          <a href="mailto:hello@shivishasoftware.com">hello@shivishasoftware.com</a>
          <a href="tel:+910000000000">+91 00000 00000</a>
          <span>India</span>
        </div>
      </div>
      <div class="section-shell footer-bottom">
        <span>&copy; 2026 SHIVISHA Software Solutions. All rights reserved.</span>
        <span>Built for modern business management.</span>
      </div>
    `;
  }

  function renderProductGrid() {
    const grid = byId("product-grid");
    if (!grid) return;

    grid.innerHTML = data.products
      .map(
        (product) => `
          <article class="product-card reveal">
            <div class="product-card-top">
              <span class="product-icon">${product.shortName.charAt(0)}</span>
              <span>${product.eyebrow}</span>
            </div>
            <h3>${product.name}</h3>
            <p>${product.short}</p>
            <ul>
              ${product.features.slice(0, 4).map((feature) => `<li>${iconMark()}${feature}</li>`).join("")}
            </ul>
            <a class="text-link" href="${productHref(product)}">View details</a>
          </article>
        `
      )
      .join("");
  }

  function renderTestimonials() {
    const grid = byId("testimonial-grid");
    if (!grid) return;

    grid.innerHTML = data.testimonials
      .map(
        (item) => `
          <figure class="testimonial-card reveal">
            <blockquote>${item.quote}</blockquote>
            <figcaption>
              <strong>${item.name}</strong>
              <span>${item.role}</span>
            </figcaption>
          </figure>
        `
      )
      .join("");
  }

  function mockup(product) {
    return `
      <div class="mockup-window reveal" aria-label="${product.name} dashboard preview">
        <div class="mockup-top">
          <span></span><span></span><span></span>
          <strong>${product.shortName} Dashboard</strong>
        </div>
        <div class="mockup-body">
          <aside class="mockup-menu">
            ${product.highlights.map((item) => `<span>${item}</span>`).join("")}
          </aside>
          <div class="mockup-content">
            <div class="mock-metrics">
              ${product.metrics
                .map(
                  ([label, value]) => `
                    <div>
                      <small>${label}</small>
                      <b>${value}</b>
                    </div>
                  `
                )
                .join("")}
            </div>
            <div class="mock-chart">
              <span style="height: 60%"></span>
              <span style="height: 42%"></span>
              <span style="height: 78%"></span>
              <span style="height: 56%"></span>
              <span style="height: 88%"></span>
              <span style="height: 70%"></span>
            </div>
            <div class="mock-table">
              ${product.rows
                .map(
                  (row, index) => `
                    <div>
                      <span>${row}</span>
                      <em>${index % 2 === 0 ? "Updated" : "Pending"}</em>
                    </div>
                  `
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function pricingCards(product) {
    return product.pricing
      .map(
        (plan) => `
          <article class="pricing-card ${plan.popular ? "popular" : ""} reveal">
            ${plan.popular ? '<span class="badge">Most Popular</span>' : ""}
            <h3>${plan.plan}</h3>
            <strong>${plan.price}</strong>
            <p>${plan.note}</p>
            <ul>
              ${plan.features.map((feature) => `<li>${iconMark()}${feature}</li>`).join("")}
            </ul>
            <a class="button ${plan.popular ? "button-primary" : "button-secondary"}" href="/contact">Request Demo</a>
          </article>
        `
      )
      .join("");
  }

  function renderProductPage() {
    const target = byId("product-page");
    if (!target) return;

    const product = data.products.find((item) => item.id === productId) || data.products[0];
    document.title = `${product.name} | SHIVISHA Software Solutions`;

    target.innerHTML = `
      <section class="product-hero section-shell">
        <div class="product-hero-grid">
          <div class="reveal">
            <span class="eyebrow">${product.eyebrow}</span>
            <h1>${product.name}</h1>
            <p>${product.description}</p>
            <div class="hero-actions">
              <a class="button button-primary" href="/contact">Get Started</a>
              <a class="button button-secondary" href="#pricing">View Pricing</a>
            </div>
          </div>
          ${mockup(product)}
        </div>
      </section>

      <section class="section-shell section-pad">
        <div class="section-heading reveal">
          <span class="eyebrow">Features</span>
          <h2>Everything your team needs to manage daily work</h2>
          <p>${product.tagline}</p>
        </div>
        <div class="feature-grid">
          ${product.features
            .map(
              (feature, index) => `
                <article class="feature-card reveal">
                  <span>${String(index + 1).padStart(2, "0")}</span>
                  <h3>${feature}</h3>
                  <p>${featureCopy(feature)}</p>
                </article>
              `
            )
            .join("")}
        </div>
      </section>

      <section class="section-pad soft-band">
        <div class="section-shell screenshot-section">
          <div class="section-heading reveal">
            <span class="eyebrow">Screenshots</span>
            <h2>Clean interface preview for real operational workflows</h2>
            <p>
              Review a dashboard-style preview designed around the daily tasks
              this product helps your team manage.
            </p>
          </div>
          ${mockup(product)}
        </div>
      </section>

      <section id="pricing" class="section-shell section-pad">
        <div class="section-heading reveal">
          <span class="eyebrow">Monthly pricing</span>
          <h2>Choose the right ${product.shortName} plan</h2>
          <p>
            Start lean, upgrade as operations grow, and request custom modules
            when your business needs a specialized workflow.
          </p>
        </div>
        <div class="pricing-grid">${pricingCards(product)}</div>
      </section>

      <section class="section-pad contact-band">
        <div class="section-shell product-cta reveal">
          <span class="eyebrow">Book a demo</span>
          <h2>See how ${product.shortName} can fit your business workflow.</h2>
          <a class="button button-primary" href="/contact">Request Demo</a>
        </div>
      </section>
    `;
  }

  function featureCopy(feature) {
    const copy = {
      "Billing system": "Create quick invoices, manage discounts, and keep billing records organized.",
      "Inventory tracking": "Monitor stock movement and keep item availability visible across daily sales.",
      "UPI payment integration": "Accept digital payments and keep settlement details connected to each bill.",
      "Thermal printing": "Print compact receipts for fast retail counters and customer handover.",
      "Customer & Udhaar management": "Track customer balances, payments, and credit history in one place.",
      "Student management": "Maintain student profiles, classes, sections, and administrative records.",
      "Attendance tracking": "Record attendance and review trends by class, section, or date.",
      "Fee management": "Manage collections, receipts, dues, and payment follow-ups.",
      "Result system": "Prepare marks, grades, and academic summaries with cleaner records.",
      "Patient records": "Keep patient details, visit history, and treatment notes accessible.",
      "Appointment scheduling": "Organize bookings, queues, and follow-ups for smoother visits.",
      "Billing & reports": "Create bills and review operational reports for better decisions.",
      "Doctor management": "Manage doctor schedules, departments, and availability.",
      "Stock tracking": "Track item quantities, movement, and availability across your stock cycle.",
      "Alerts for low stock": "Receive timely prompts when important items need replenishment.",
      "Reports & analytics": "Understand stock value, movement, and performance through clear reports."
    };

    return copy[feature] || "A practical module designed to reduce manual work and improve visibility.";
  }

  function revealOnScroll() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    items.forEach((item) => observer.observe(item));
  }

  renderHeader();
  renderFooter();
  renderProductGrid();
  renderTestimonials();
  renderProductPage();
  revealOnScroll();
})();
