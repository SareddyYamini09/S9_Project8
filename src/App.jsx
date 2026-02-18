import ProductGrid from "./components/ProductGrid";

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="logo">Page & Pixel</div>

        <div className="header-center">
          <input className="search" placeholder="Search books..." />
          <span className="cart">🛒 0</span>
        </div>
      </header>

      <ProductGrid />

      <footer className="footer">
        <p>© Page & Pixel</p>
      </footer>
    </div>
  );
}

export default App;
