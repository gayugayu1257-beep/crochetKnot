import "../styles/About.css";
import { FiHeart, FiStar, FiAward, FiUserCheck } from "react-icons/fi";

const About = () => {
  return (
    <div className="about-wrapper">

      {/* ===== HERO ===== */}
      <section className="about-hero">
        <h1>About CrochetLove</h1>
        <p>
          Handmade with love, crafted with passion. Every stitch tells a story 🤍
        </p>
      </section>

      {/* ===== SECTION 1 ===== */}
      <section className="about-block">
        <div className="about-flex">
          <div className="about-text">
            <h2>Handmade With Love</h2>
            <p>
              What started as a small hobby turned into a heartfelt journey of
              creativity. Every product is made patiently and carefully,
              ensuring it carries warmth, love, and happiness.
            </p>
          </div>

          <div className="about-img">
            <img src="/images/craft.jpg" alt="Craft" />
          </div>
        </div>
      </section>

      {/* ===== SECTION 2 (Reverse) ===== */}
      <section className="about-block">
        <div className="about-flex reverse">
          <div className="about-img">
            <img src="/images/yarn.jpg" alt="Yarn" />
          </div>

          <div className="about-text">
            <h2>Made With Premium Quality</h2>
            <p>
              We carefully choose soft, premium yarns to ensure every product
              not only looks beautiful but feels comfortable and lasts longer.
            </p>
          </div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className="values">
        <h2>What We Believe</h2>

        <div className="values-grid">
          <div className="value-card pink">
            <FiHeart />
            <h3>Handcrafted</h3>
            <p>Every item is made by hand with patience & love</p>
          </div>

          <div className="value-card violet">
            <FiStar />
            <h3>Unique</h3>
            <p>No two pieces are exactly the same — just like you</p>
          </div>

          <div className="value-card green">
            <FiAward />
            <h3>Premium</h3>
            <p>High-quality materials and perfect finishing</p>
          </div>

          <div className="value-card peach">
            <FiUserCheck />
            <h3>Custom</h3>
            <p>We make special customized crochet gifts</p>
          </div>
        </div>
      </section>

      {/* ===== END ===== */}
      <section className="end-msg">
        <p>
          Thank you for supporting handmade art 🤍  
          You aren’t just buying a product… you’re buying love, time & creativity.
        </p>
      </section>

    </div>
  );
};

export default About;
