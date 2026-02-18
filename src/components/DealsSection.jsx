// src/components/DealsSection.jsx
const deals = [
  {
    title: "Inverter AC 1.5 Ton",
    tag: "Up to 30% OFF",
    desc: "5‑star energy rating with fast cooling."
  },
 
  {
    title: "Double Door Refrigerator",
    tag: "Exchange Offer",
    desc: "Frost‑free with convertible freezer."
  }
];

function DealsSection() {
  return (
    <section className="section">
      <h2>Today&apos;s Search for books</h2>
      <div className="deals-grid">
        {deals.map((d) => (
          <article key={d.title} className="deal-card">
            <div className="deal-tag">{d.tag}</div>
            <h3>{d.title}</h3>
            <p>{d.desc}</p>
            <button className="primary-btn small">Add to Cart</button>
          </article>
        ))}
      </div>
    </section>
  );
}
export default DealsSection;