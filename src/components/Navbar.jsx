import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";

import "../styles/Navbar.css";

const Navbar = ({ wishlist, cartItems }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        <div className="logo">Crochet Knot</div>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </div>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/products" onClick={() => setMenuOpen(false)}>Products</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        </nav>

        <div className="search-box">
          <FiSearch className="search-icon" />
          <input type="text" placeholder="Search..." />
        </div>

        <div className="nav-icons">
          <NavLink to="/wishlist" className="icon-link">
            <span className="icon-wrapper">
              <FiHeart />
              <span className="badge">{wishlist.length}</span>
            </span>
          </NavLink>

          <NavLink to="/cart" className="icon-link">
            <span className="icon-wrapper">
              <FiShoppingCart />
              <span className="badge">{cartItems.length}</span>
            </span>
          </NavLink>

          <NavLink to="/login" className="icon-link">
  <FiUser />
</NavLink>

        </div>

      </div>
    </header>
  );
};

export default Navbar;
