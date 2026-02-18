// src/components/Header.jsx
function Header() {
  return (
    <header className="header">
      <div className="logo">Page & Pixel</div>
      <div className="search-bar">
        <input placeholder="Search for refrigerators, ACs, washing machines..." />
      </div>
      <nav className="nav-links">
        <a>Home</a>
        <a>Categories</a>
        <a>Deals</a>
        <a>Support</a>
      </nav>
      <div className="header-actions">
        <button className="link-btn">Login</button>
        <button className="cart-btn">Cart (0)</button>
      </div>
    </header>
  );
}
export default Header;