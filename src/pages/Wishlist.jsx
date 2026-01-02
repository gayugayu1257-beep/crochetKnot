// src/pages/Wishlist.jsx
import React from "react";
import { FaHeart } from "react-icons/fa";
import "../styles/Wishlist.css";

const images = [
  { id: 1, src: "/images/elephantkc.jpeg", name: "Product 1" },
  { id: 2, src: "/images/girldoll.jpeg", name: "Product 2" },
  { id: 3, src: "/public/images/flowermh.jpeg", name: "Product 3" },
  { id: 4, src: "/images/pearlbag.jpeg", name: "Product 4" },
];

const Wishlist = ({ wishlist, toggleWishlist, handleAddToCart }) => {
  return (
    <div className="wishlist-container">
      {images.map((img) =>
        wishlist.includes(img.id) ? (
          <div key={img.id} className="card">
            <img src={img.src} alt={img.name} />
            <p>{img.name}</p>
            <div className="actions">
              <FaHeart
                className="heart liked"
                onClick={() => toggleWishlist(img.id)}
              />
              <button onClick={() => handleAddToCart(img)}>Buy Now</button>
            </div>
          </div>
        ) : null
      )}
    </div>
  );
};

export default Wishlist;
