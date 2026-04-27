import { NavLink } from "react-router-dom";
import logoUrl from "../assets/logo.png";

export default function Brand({ compact = false, className = "" }) {
  return (
    <NavLink className={`brand ${className}`.trim()} to="/" aria-label="SHIVISHA Software Solutions home">
      <img className="brand-logo" src={logoUrl} alt="" aria-hidden="true" />
      <span>
        <strong>SHIVISHA</strong>
        {!compact && <small>Software Solutions</small>}
      </span>
    </NavLink>
  );
}
