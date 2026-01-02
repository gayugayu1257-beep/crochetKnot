import "../styles/CTA.css";

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-box">
        <h2>Ready to Order Your Crochet?</h2>

        <p>
          Contact us on WhatsApp or Instagram to place your order or discuss
          custom designs
        </p>

        <div className="cta-buttons">
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noreferrer"
            className="btn primary"
          >
            Order on WhatsApp
          </a>

          <a href="/contact" className="btn outline">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
