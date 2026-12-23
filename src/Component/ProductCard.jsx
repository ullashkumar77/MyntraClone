import "./ProductCard.css";

const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='500' fill='%23f5f5f6'%3E%3Crect width='400' height='500'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2394969f' font-family='sans-serif' font-size='18'%3EImage Unavailable%3C/text%3E%3C/svg%3E";

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onSelectProduct,
}) {
  return (
    <article className="product-card" onClick={() => onSelectProduct(product)}>
      <div className="product-img-wrap">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMG;
          }}
        />

        <div className="rating-pill">
          <span>{product.rating}</span>
          <span className="rating-star">★</span>
          <span>| {product.reviews}</span>
        </div>

        <button
          className={`card-wishlist-btn ${isWishlisted ? "wishlisted" : ""}`}
          aria-label="Toggle Wishlist"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill={isWishlisted ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      <div className="product-info">
        <h3 className="product-brand">{product.brand}</h3>
        <p className="product-title">{product.title}</p>
        <div className="product-pricing">
          <span className="price-current">₹{product.price.toLocaleString("en-IN")}</span>
          <span className="price-mrp">₹{product.mrp.toLocaleString("en-IN")}</span>
          <span className="price-discount">({product.discount}% OFF)</span>
        </div>
      </div>
    </article>
  );
}
