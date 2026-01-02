import "../styles/Contact.css";
import {
  FiMessageCircle,
  FiInstagram,
  FiMail,
  FiMapPin,
  FiClock
} from "react-icons/fi";

const Contact = () => {
  return (
    <div className="contact">

      {/* HERO */}
      <section className="contact-hero">
        <h1>Get in Touch</h1>
        <p>
          Have a question or want to place an order? We'd love to hear from you!
        </p>
      </section>

      {/* MAIN */}
      <section className="contact-wrapper">

        {/* LEFT */}
        <div className="contact-left">

          <div className="contact-card">
            <FiMessageCircle className="icon pink" />
            <h3>WhatsApp</h3>
            <p>Chat with us instantly for quick responses</p>
            <button className="fill">Open WhatsApp</button>
          </div>

          <div className="contact-card">
            <FiInstagram className="icon violet" />
            <h3>Instagram</h3>
            <p>Follow us for updates and inspiration</p>
            <button className="outline">Visit Instagram</button>
          </div>

          <div className="contact-card">
            <FiMail className="icon green" />
            <h3>Email</h3>
            <p>
              hello@crochetlove.com <br />
              We'll respond within 24 hours
            </p>
          </div>

        </div>

        {/* RIGHT FORM */}
        <div className="contact-form">
          <h2>Send us a Message</h2>

          <div className="form-row">
            <div>
              <label>Name *</label>
              <input type="text" placeholder="Your name" />
            </div>

            <div>
              <label>Email *</label>
              <input type="email" placeholder="your@email.com" />
            </div>
          </div>

          <label>Phone Number (Optional)</label>
          <input type="text" placeholder="+91 1234567890" />

          <label>Message *</label>
          <textarea placeholder="Tell us about what you're looking for..." />

          <button className="send">
            Send Message via WhatsApp
          </button>

          <p className="note">
            By submitting this form, you'll be redirected to WhatsApp to complete your message.
          </p>
        </div>

      </section>

      {/* ADDITIONAL INFO */}
      <section className="additional">

        <h2>Additional Information</h2>

        <div className="info-grid">
          <div className="info-box">
            <FiMapPin className="icon pink" />
            <h4>Location</h4>
            <p>
              We are based in India and ship across the country.
              International shipping available on request.
            </p>
          </div>

          <div className="info-box">
            <FiClock className="icon violet" />
            <h4>Response Time</h4>
            <p>
              We typically respond within 24 hours.
              WhatsApp messages are answered fastest!
            </p>
          </div>
        </div>

        <div className="custom-box">
          <h3>Custom Orders</h3>
          <p>
            Looking for something specific? We love working on custom orders!
          </p>

          <ul>
            <li>Custom colors available for most products</li>
            <li>Size customization for bags and poshaks</li>
            <li>Special occasion gifts and personalization</li>
            <li>Bulk orders for events (minimum quantity applies)</li>
          </ul>
        </div>

      </section>

    </div>
  );
};

export default Contact;
