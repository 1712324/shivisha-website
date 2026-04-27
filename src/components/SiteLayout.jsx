import { Outlet } from "react-router-dom";
import { products } from "../data/products.js";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function SiteLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer products={products} />
    </>
  );
}
