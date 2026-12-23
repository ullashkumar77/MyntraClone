import "./Drawers.css";

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveWishlist,
  onMoveToBag,
}) {
  if (!isOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3>My Wishlist ({wishlistItems.length})</h3>
          <button className="drawer-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="drawer-body">
          {wishlistItems.length === 0 ? (
            <div className="drawer-empty">
              <h4>Your wishlist is empty</h4>
              <p>Tap the heart icon on any item to save it for later.</p>
            </div>
          ) : (
            wishlistItems.map((item) => (
              <div key={item.id} className="drawer-item">
                <img src={item.image} alt={item.title} />
                <div className="drawer-item-info">
                  <div className="drawer-item-top">
                    <span className="drawer-item-brand">{item.brand}</span>
                    <button
                      className="drawer-remove"
                      onClick={() => onRemoveWishlist(item)}
                      aria-label="Remove from wishlist"
                    >
                      ×
                    </button>
                  </div>
                  <p className="drawer-item-title">{item.title}</p>
                  <div className="product-pricing">
                    <span className="price-current">
                      ₹{item.price.toLocaleString("en-IN")}
                    </span>
                    <span className="price-mrp">
                      ₹{item.mrp.toLocaleString("en-IN")}
                    </span>
                    <span className="price-discount">({item.discount}% OFF)</span>
                  </div>

                  <button
                    className="move-bag-btn"
                    onClick={() => onMoveToBag(item)}
                  >
                    Move to Bag
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
