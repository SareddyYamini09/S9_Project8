import { useState } from 'react';
import ProductModal from './ProductModal';

const products = [
  { img: "/I don't.jpg", name: "I don't love you any more", price: "₹199" },
  { img: "/krishna.webp", name: "Undefetable Krishna", price: "₹376" },
  { img: "/Alone.webp", name: "The Art of Being Alone", price: "₹255" },
  { img: "/Twisted.webp", name: "Twisted Series", price: "₹999" },
  { img: "/Harry.jpg", name: "Harry Potter", price: "₹1,499" },
  { img: "/jee.jpg", name: "JEE mock Test Papers", price: "₹599" },
  { img: "/booster.jpg", name: "Incredible brain boosters", price: "₹350" },
  { img: "/calm.webp", name: "Keep Calm", price: "₹200" },
  { img: "/money.jpg", name: "The Psychology of Money", price: "₹399" },
  { img: "/myth.webp", name: "Mythology books for kids", price: "₹799" }
];

function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openDetails = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <>
      <main className="main">
        <div className="nav-bar">
          <span>Home</span>
          <span>Categories</span>
          <span>Deals</span>
          <span>Support</span>
        </div>
        <div className="grid">
          {products.map((product, index) => (
            <div key={index} className="product-card">
              <img src={product.img} alt={product.name} className="product-img" />
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="price">{product.price}</div>
                <div className="product-actions">
                  <button className="add-btn">Add to Cart</button>
                  <button className="add-btn">View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <ProductModal 
        product={selectedProduct} 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </>
  );
}

export default ProductGrid;