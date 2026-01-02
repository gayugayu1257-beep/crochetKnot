import "../styles/Featured.css";

const products = [
  {
    id: 1,
    title: "Floral Keychain",
    price: "₹199 - ₹299",
    img: "/images/turtle1kc.jpeg",
    tag: "Keychains",
  },
  {
    id: 2,
    title: "Handmade Tote Bag",
    price: "₹599 - ₹899",
    img: "/images/bag.jpeg",
    tag: "Purses & Bags"
  },
  {
    id: 3,
    title: "Kanha Ji Poshak",
    price: "₹799 - ₹1,299",
    img: "/images/sunflomh.jpeg",
    tag: "Poshak",
  },
  {
    id: 4,
    title: "Rose Bouquet",
    price: "₹399 - ₹699",
    img: "/images/teddyboquet.jpeg",
    tag: "Flowers",
  },
];

const Featured = () => {
  return (
    <section className="featured">
      <h2>Featured Collection</h2>
      <p className="subtitle">
        Browse our most loved handmade crochet items, each crafted with attention
        to detail
      </p>

      <div className="product-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.img} alt={item.title} />
            <div className="card-body">
              <span className="tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p className="price">{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="view-btn">View All Products →</button>
    </section>
  );
};

export default Featured;
