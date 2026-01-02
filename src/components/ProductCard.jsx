export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-img">
        <img src={product.image} alt={product.title} />
        <span className={`badge ${product.status === "Out of Stock" ? "out" : ""}`}>
          {product.status}
        </span>
      </div>

      <div className="product-info">
        <span className="category">{product.category}</span>
        <h3>{product.title}</h3>
        <p>{product.desc}</p>
        <strong>{product.price}</strong>
      </div>
    </div>
  );
}
