import "../styles/Footer.css";
import { FaWhatsapp, FaInstagram, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <h3>Crochet Knot</h3>
          <p>
            Handmade crochet products crafted with love and care.
            Each piece is unique and made to order.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer-links">
          <h4>Categories</h4>
          <ul>
            <li>Keychains</li>
            <li>Purses & Bags</li>
            <li>Kanha Ji Poshak</li>
            <li>Flowers & Bouquets</li>
          </ul>
        </div>

        {/* Social */}
        <div className="footer-social">
          <h4>Connect With Us</h4>
          <div className="social-icons">
            <a href="#"><FaWhatsapp /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaEnvelope /></a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        © 2025 Crochet Love. All rights reserved. Made with love.
      </div>
    </footer>
  );
};

export default Footer;
