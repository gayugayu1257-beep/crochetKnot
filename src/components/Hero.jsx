import "../styles/Hero.css";
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* Badge */}
        <span className="hero-badge">🧶 Handmade with Love</span>

        {/* Heading */}
        <h1 className="hero-title">
          Handmade <br />
          Crochet with Love
        </h1>

        {/* Description */}
        <p className="hero-text">
          Discover unique handmade crochet pieces – from charming keychains to
          beautiful bouquets. <br />
          Each item is lovingly crafted to bring joy to your everyday life.
        </p>

        {/* Buttons */}
        <div className="hero-buttons">
          <button className="btn primary">Explore Products →</button>
          <button className="btn secondary">Learn Our Story</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
