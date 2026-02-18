// src/components/Hero.jsx
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Books</h1>
        <p>Best deals on brain booster books!</p>
        <div className="hero-buttons">
          <button className="btn btn-primary">Shop Books</button>
          <button className="btn btn-secondary">View All Deals</button>
        </div>
      </div>
      <div className="hero-images">
        <img src="/fridge.jpg" alt="LG Refrigerator" className="hero-img main" />
        <img src="/washing-mach.jpg" alt="Samsung Washing Machine" className="hero-img" />
        <img src="/ac.jpg" alt="Air Conditioner" className="hero-img small" />
      </div>
    </section>
  );
}
export default Hero;