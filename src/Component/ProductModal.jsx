import { useState } from "react";
import "./ProductModal.css";

export default function ProductModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          ×
        </button>

        <div className="modal-image-pane">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="modal-details">
          <div>
            <h2 className="modal-brand">{product.brand}</h2>
            <p className="modal-title">{product.title}</p>
          </div>

          <div className="modal-rating-box">
            <span>{product.rating}</span>
            <span style={{ color: "#03a685" }}>★</span>
            <span style={{ color: "#535766", fontWeight: 500 }}>
              | {product.reviews} Ratings
            </span>
          </div>

          <div className="modal-price-row">
            <span className="modal-price">₹{product.price.toLocaleString("en-IN")}</span>
            <span className="modal-mrp">MRP ₹{product.mrp.toLocaleString("en-IN")}</span>
            <span className="modal-discount">({product.discount}% OFF)</span>
          </div>
          <span className="tax-note">inclusive of all taxes</span>

          <div>
            <div className="size-heading" style={{ marginBottom: 10 }}>
              Select Size
            </div>
            <div className="size-options">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  className={`size-btn ${selectedSize === size ? "selected" : ""}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <p className="modal-desc">{product.description}</p>

          <div className="modal-actions">
            <button
              className="btn-primary"
              onClick={() => {
                onAddToCart(product, selectedSize);
                onClose();
              }}
            >
              Add to Bag
            </button>

            <button
              className="btn-secondary"
              onClick={() => onToggleWishlist(product)}
            >
              {isWishlisted ? "♥ Wishlisted" : "♡ Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
