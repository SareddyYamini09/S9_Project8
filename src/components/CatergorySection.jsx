// src/components/CategorySection.jsx ← Updated with 11 categories
const categories = [
  { name: "I don't love you any more", img: "/I don't.jpg" },
  { name: "Undefeatable krishna", img: "/krishna.webp" },
  { name: "The art of being alone", img: "/Alone.webp" },
  { name: "Twisted Series", img: "/Twisted.webp" },
  { name: "Harry Potter", img: "/Harry.jpg" },
  { name: "JEE Main Mock Test Papers", img: "/jee.jpg" },
  { name: "Incredible brain boosters", img: "/booster.jpg" },
  { name: "Keep Calm", img: "/calm.webp" },
  { name: "The Psychology of Money", img: "/money.jpg" },
  { name: "Mythology books for kids", img: "/myth.webp" } // Reuse AC image temporarily
];

function CategorySection() {
  return (
    <section className="section">
      <h2>Shop by Category</h2>
      <div className="category-grid">
        {categories.map((category) => (
          <div className="category-card" key={category.name}>
            <img 
              src={category.img} 
              alt={category.name} 
              className="category-img" 
              onError={(e) => {
                e.target.src = "/fridge.jpg"; // Fallback image
              }}
            />
            <div className="category-content">
              <h3>{category.name}</h3>
              <button className="category-btn">Shop Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default CategorySection;