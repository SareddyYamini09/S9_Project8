const ProductModal = ({ product, isOpen, onClose }) => {
  if (!isOpen || !product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-body">
          <img src={product.img} alt={product.name} className="modal-img" />
          <div className="modal-info">
            <h2>{product.name}</h2>
            <div className="modal-price">{product.price}</div>
            <p>⭐⭐⭐⭐⭐ 4.8 (127 reviews)</p>
            <ul>
              <li>Free installation</li>
              <li>2-year warranty</li>
              <li>Fast delivery</li>
            </ul>
            <div className="modal-buttons">
              <button className="add-btn">Add to Cart</button>
              <button className="buy-btn">Buy Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;