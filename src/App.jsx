import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Featured from "./components/Featured";
import WhyChoose from "./components/WhyChoose";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

/* PAGES */
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";
import Success from "./pages/Success";
import Login from "./pages/Login";
import LoginSuccess from "./pages/LoginSuccess";

function App() {
  // STATE
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([1, 2, 3, 4]); // default 4 images

  // FUNCTIONS
  const handleAddToCart = (item) => {
    if (!cartItems.includes(item.id)) {
      setCartItems([...cartItems, item.id]);
    }
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <>
      <Navbar cartItems={cartItems} wishlist={wishlist} />

      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Featured />
              <WhyChoose />
              <CTA />
            </>
          }
        />

        {/* STATIC PAGES */}
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* WISHLIST PAGE */}
        <Route
          path="/wishlist"
          element={
            <Wishlist
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              handleAddToCart={handleAddToCart}
            />
          }
        />

        {/* CART PAGE */}
        <Route
          path="/cart"
          element={<Cart cartItems={cartItems} />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/login-success" element={<LoginSuccess />} />

        <Route path="/payment" element={<Payment />} />
        <Route path="/success" element={<Success />} />
        

      </Routes>

      <Footer />
    </>
  );
}

export default App;
