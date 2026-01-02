import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import "../styles/products.css";

const categories = ["All", "Keychains", "Purses & Bags", "Poshak", "Flowers"];

export default function Products() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? products
      : products.filter(p => p.category === active);

  return (
    <section className="products-page">

      {/* TITLE */}
      <h1 className="products-title">Our Products</h1>
      <p className="products-subtitle">
        Browse our complete collection of handmade crochet items. Each piece is crafted with love and care.
      </p>

      {/* FILTERS */}
      <div className="filter-bar">
        {categories.map(cat => (
          <button
            key={cat}
            className={active === cat ? "active" : ""}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div className="products-grid">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </section>
  );
}
