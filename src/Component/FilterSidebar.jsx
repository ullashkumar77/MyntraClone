import "./FilterSidebar.css";

const DISCOUNT_OPTIONS = [10, 20, 30, 40, 50];

export default function FilterSidebar({
  isOpen,
  onClose,
  allBrands,
  selectedBrands,
  onToggleBrand,
  maxPrice,
  onMaxPriceChange,
  minDiscount,
  onMinDiscountChange,
  onClearAll,
}) {
  return (
    <>
      <div
        className={`filter-backdrop ${isOpen ? "open" : ""}`}
        onClick={onClose}
      />

      <aside className={`filter-sidebar ${isOpen ? "open" : ""}`}>
        <div className="filter-header">
          <h3>Filters</h3>
          <div>
            <button className="clear-filters-btn" onClick={onClearAll}>
              Clear All
            </button>
            <button
              className="mobile-filter-close"
              onClick={onClose}
              aria-label="Close filters"
            >
              ×
            </button>
          </div>
        </div>

        {/* Brand Filter */}
        <div className="filter-group">
          <div className="filter-group-title">Brand</div>
          {allBrands.map((brand) => (
            <label key={brand} className="filter-option">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => onToggleBrand(brand)}
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>

        {/* Price Filter */}
        <div className="filter-group">
          <div className="filter-group-title">Price</div>
          <div className="price-range-value">Up to ₹{maxPrice.toLocaleString("en-IN")}</div>
          <input
            type="range"
            className="price-slider"
            min="500"
            max="4000"
            step="100"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
          />
        </div>

        {/* Discount Filter */}
        <div className="filter-group">
          <div className="filter-group-title">Discount Range</div>
          {DISCOUNT_OPTIONS.map((pct) => (
            <label key={pct} className="filter-option">
              <input
                type="radio"
                name="discount"
                checked={minDiscount === pct}
                onChange={() => onMinDiscountChange(pct)}
              />
              <span>{pct}% and above</span>
            </label>
          ))}
        </div>
      </aside>
    </>
  );
}
