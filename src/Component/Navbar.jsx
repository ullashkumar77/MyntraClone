import { useState } from "react";
import "./Navbar.css";

const NAV_ITEMS = ["Men", "Women", "Kids", "Home", "Beauty"];

export default function Navbar({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  wishlistCount,
  cartCount,
  onOpenWishlist,
  onOpenCart,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryClick = (category) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    const section = document.getElementById("shop-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          <button
            className="menu-toggle"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>

          <div className="brand-logo" onClick={() => onSelectCategory("All")}>
            <div className="logo-mark">M</div>
            <span className="logo-text">MYNTRA</span>
          </div>

          <nav className="nav-links" aria-label="Main Categories">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                className={`nav-link ${activeCategory === item ? "active" : ""}`}
                onClick={() => handleCategoryClick(item)}
              >
                {item}
                {item === "Beauty" && <span className="nav-badge-new">NEW</span>}
              </button>
            ))}
          </nav>
        </div>

        <div className="search-box desktop-search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search for products, brands and more"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search" onClick={() => onSearchChange("")} aria-label="Clear search">
              ×
            </button>
          )}
        </div>

        <div className="nav-actions">
          <button className="action-btn" onClick={onOpenWishlist} aria-label="Wishlist">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span className="action-label">Wishlist</span>
            {wishlistCount > 0 && <span className="action-badge">{wishlistCount}</span>}
          </button>

          <button className="action-btn" onClick={onOpenCart} aria-label="Shopping Bag">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="action-label">Bag</span>
            {cartCount > 0 && <span className="action-badge">{cartCount}</span>}
          </button>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="mobile-search-bar">
        <div className="search-box">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search brands, shirts, sneakers..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search" onClick={() => onSearchChange("")}>
              ×
            </button>
          )}
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? "open" : ""}`}>
        {["All", ...NAV_ITEMS].map((item) => (
          <button
            key={item}
            className={`mobile-nav-item ${activeCategory === item ? "active" : ""}`}
            onClick={() => handleCategoryClick(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </header>
  );
}
