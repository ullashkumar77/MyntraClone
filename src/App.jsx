import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS } from "./Data/Products";
import Navbar from "./Component/Navbar";
import HeroSlider from "./Component/HeroSlider";
import FilterSidebar from "./Component/FilterSidebar";
import ProductCard from "./Component/ProductCard";
import ProductModal from "./Component/ProductModal";
import CartDrawer from "./Component/CartDrawer";
import WishlistDrawer from "./Component/WishlistDrawer";
import Footer from "./Component/Footer";
import "./App.css";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(4000);
  const [minDiscount, setMinDiscount] = useState(0);
  const [sortBy, setSortBy] = useState("recommended");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("myntra_cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("myntra_wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("myntra_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("myntra_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 2400);
  };

  const allBrands = useMemo(
    () => [...new Set(PRODUCTS.map((p) => p.brand))].sort(),
    []
  );

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const clearAllFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
    setSelectedBrands([]);
    setMaxPrice(4000);
    setMinDiscount(0);
    setSortBy("recommended");
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      const matchCategory =
        activeCategory === "All" || product.category === activeCategory;
      const matchQuery =
        !query ||
        product.brand.toLowerCase().includes(query) ||
        product.title.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      const matchBrand =
        selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      const matchPrice = product.price <= maxPrice;
      const matchDiscount = product.discount >= minDiscount;

      return (
        matchCategory &&
        matchQuery &&
        matchBrand &&
        matchPrice &&
        matchDiscount
      );
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "discount") {
      return [...list].sort((a, b) => b.discount - a.discount);
    }
    if (sortBy === "rating") {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [activeCategory, searchQuery, selectedBrands, maxPrice, minDiscount, sortBy]);

  const handleAddToCart = (product, size) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.id === product.id && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { ...product, size, qty: 1 }];
    });
    showToast(`Added ${product.brand} (${size}) to Bag`);
  };

  const handleUpdateQty = (id, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === size
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveCartItem = (id, size) => {
    setCart((prev) =>
      prev.filter((item) => !(item.id === id && item.size === size))
    );
  };

  const handleToggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      showToast("Removed from Wishlist");
    } else {
      setWishlist((prev) => [...prev, product]);
      showToast(`Saved ${product.brand} to Wishlist`);
    }
  };

  const handleMoveToBag = (product) => {
    handleAddToCart(product, product.sizes[0]);
    setWishlist((prev) => prev.filter((item) => item.id !== product.id));
  };

  const totalBagCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="app-container">
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        wishlistCount={wishlist.length}
        cartCount={totalBagCount}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="main-content">
        <HeroSlider onSelectCategory={setActiveCategory} />

        {/* Quick Category Filter Strip */}
        <div className="category-strip">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`category-pill ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Shop Section Header */}
        <section id="shop-section">
          <div className="shop-header">
            <div className="shop-title-group">
              <h2 className="shop-title">
                {activeCategory === "All" ? "Trending Styles" : activeCategory}
              </h2>
              <span className="shop-count">
                — {filteredProducts.length} items
              </span>
            </div>

            <div className="shop-controls">
              <button
                className="mobile-filter-btn"
                onClick={() => setIsMobileFilterOpen(true)}
              >
                ☰ Filters
              </button>

              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
              >
                <option value="recommended">Sort by: Recommended</option>
                <option value="discount">Better Discount</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
              </select>
            </div>
          </div>

          <div className="shop-layout">
            <FilterSidebar
              isOpen={isMobileFilterOpen}
              onClose={() => setIsMobileFilterOpen(false)}
              allBrands={allBrands}
              selectedBrands={selectedBrands}
              onToggleBrand={toggleBrand}
              maxPrice={maxPrice}
              onMaxPriceChange={setMaxPrice}
              minDiscount={minDiscount}
              onMinDiscountChange={setMinDiscount}
              onClearAll={clearAllFilters}
            />

            <div className="products-section">
              {filteredProducts.length === 0 ? (
                <div className="empty-state">
                  <h3>No matching styles found</h3>
                  <p>Try adjusting your search or clearing active filters.</p>
                  <button className="reset-btn" onClick={clearAllFilters}>
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="products-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlist.some((w) => w.id === product.id)}
                      onToggleWishlist={handleToggleWishlist}
                      onSelectProduct={setSelectedProduct}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer onSelectCategory={setActiveCategory} />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isWishlisted={wishlist.some((w) => w.id === selectedProduct.id)}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onToggleWishlist={handleToggleWishlist}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={() => setCart([])}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlist}
        onRemoveWishlist={handleToggleWishlist}
        onMoveToBag={handleMoveToBag}
      />

      {toastMessage && <div className="toast">{toastMessage}</div>}
    </div>
  );
}
