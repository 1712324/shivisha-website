import { Link } from "react-router-dom";
import CheckMark from "./CheckMark.jsx";

export default function ProductCard({ product }) {
  return (
    <article className="product-card reveal">
      <div className="product-card-top">
        <span className="product-icon">{product.shortName.charAt(0)}</span>
        <span>{product.eyebrow}</span>
      </div>
      <h3>{product.name}</h3>
      <p>{product.short}</p>
      <ul>
        {product.features.slice(0, 4).map((feature) => (
          <li key={feature}>
            <CheckMark />
            {feature}
          </li>
        ))}
      </ul>
      <Link className="text-link" to={`/products/${product.slug}`}>
        View details
      </Link>
    </article>
  );
}
