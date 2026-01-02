import "../styles/WhyChoose.css";

const data = [
  {
    title: "Handmade with Love",
    text: "Every piece is carefully crafted by hand, ensuring unique quality and personal touch.",
    icon: "💗",
  },
  {
    title: "Customizable",
    text: "Want a specific color or design? We offer customization options to make your crochet piece truly yours.",
    icon: "✨",
  },
  {
    title: "Premium Quality",
    text: "We use only the finest yarn and materials to ensure durability and long-lasting beauty.",
    icon: "⭐",
  },
];

const WhyChoose = () => {
  return (
    <section className="why">
      <h2>Why Choose Our Crochet</h2>

      <div className="why-grid">
        {data.map((item, index) => (
          <div className="why-card" key={index}>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChoose;
