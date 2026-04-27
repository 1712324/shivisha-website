import { Link } from "react-router-dom";
import Brand from "./Brand.jsx";

export default function Footer({ products }) {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-grid">
        <div>
          <Brand />
          <p>
            SaaS-based management systems for retail, education, healthcare, and
            inventory-led businesses.
          </p>
        </div>
        <div>
          <h3>Products</h3>
          {products.map((product) => (
            <Link key={product.id} to={`/products/${product.slug}`}>
              {product.shortName}
            </Link>
          ))}
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/dashboard">Dashboard</Link>
          <a href="/#about">About</a>
          <a href="/#testimonials">Testimonials</a>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <a href="mailto:shivam2000anand@gmail.com">shivam2000anand@gmail.com</a>
          <a href="tel:8603406939">8603406939</a>
          <span>India</span>
        </div>
      </div>
      <div className="section-shell footer-bottom">
        <span>&copy; 2026 SHIVISHA Software Solutions. All rights reserved.</span>
        <span>Built for modern business management.</span>
      </div>
    </footer>
  );
}
