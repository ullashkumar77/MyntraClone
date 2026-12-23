import { useState } from "react";
import "./Drawers.css";

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}) {
  const [couponInput, setCouponInput] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const totalMrp = cartItems.reduce((sum, item) => sum + item.mrp * item.qty, 0);
  const totalSelling = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const mrpDiscount = totalMrp - totalSelling;
  const couponDiscount = couponApplied && totalSelling >= 999 ? 200 : 0;
  const finalTotal = Math.max(0, totalSelling - couponDiscount);

  const handleApplyCoupon = () => {
    if (couponInput.trim().toUpperCase() === "MYNTRA200" && totalSelling >= 999) {
      setCouponApplied(true);
    }
  };

  const handleCheckout = () => {
    setOrderPlaced(true);
    onPlaceOrder();
    setCouponApplied(false);
    setCouponInput("");
  };

  const handleClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  return (
    <div className="drawer-backdrop" onClick={handleClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3>Shopping Bag ({cartItems.reduce((s, i) => s + i.qty, 0)})</h3>
          <button className="drawer-close" onClick={handleClose}>
            ×
          </button>
        </div>

        <div className="drawer-body">
          {orderPlaced ? (
            <div className="order-success">
              <div className="order-success-icon">✓</div>
              <h4>Order Placed Successfully!</h4>
              <p style={{ marginTop: 6, fontSize: 13, color: "#535766" }}>
                Thank you for shopping. Your styles will be dispatched soon.
              </p>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="drawer-empty">
              <h4>Your bag feels so light!</h4>
              <p>Add items from the catalog or your wishlist to get started.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={`${item.id}-${item.size}`} className="drawer-item">
                <img src={item.image} alt={item.title} />
                <div className="drawer-item-info">
                  <div className="drawer-item-top">
                    <span className="drawer-item-brand">{item.brand}</span>
                    <button
                      className="drawer-remove"
                      onClick={() => onRemoveItem(item.id, item.size)}
                      aria-label="Remove item"
                    >
                      ×
                    </button>
                  </div>
                  <p className="drawer-item-title">{item.title}</p>

                  <div className="drawer-meta">
                    <span className="size-chip">Size: {item.size}</span>
                    <div className="qty-controls">
                      <button
                        onClick={() => onUpdateQty(item.id, item.size, -1)}
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.size, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="product-pricing" style={{ marginTop: 6 }}>
                    <span className="price-current">
                      ₹{(item.price * item.qty).toLocaleString("en-IN")}
                    </span>
                    <span className="price-mrp">
                      ₹{(item.mrp * item.qty).toLocaleString("en-IN")}
                    </span>
                    <span className="price-discount">{item.discount}% OFF</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {!orderPlaced && cartItems.length > 0 && (
          <div className="drawer-footer">
            <div className="coupon-row">
              <input
                type="text"
                placeholder="Try code MYNTRA200 (orders ₹999+)"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
              />
              <button onClick={handleApplyCoupon}>
                {couponApplied ? "Applied" : "Apply"}
              </button>
            </div>

            <div className="price-row">
              <span>Total MRP</span>
              <span>₹{totalMrp.toLocaleString("en-IN")}</span>
            </div>
            <div className="price-row discount">
              <span>Discount on MRP</span>
              <span>−₹{mrpDiscount.toLocaleString("en-IN")}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="price-row discount">
                <span>Coupon (MYNTRA200)</span>
                <span>−₹{couponDiscount}</span>
              </div>
            )}
            <div className="price-row">
              <span>Shipping Fee</span>
              <span style={{ color: "#03a685", fontWeight: 600 }}>FREE</span>
            </div>
            <div className="price-row total">
              <span>Total Amount</span>
              <span>₹{finalTotal.toLocaleString("en-IN")}</span>
            </div>

            <button className="place-order-btn" onClick={handleCheckout}>
              Place Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
