import "./Footer.css";

export default function Footer({ onSelectCategory }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h4>Online Shopping</h4>
          <ul>
            {["Men", "Women", "Kids", "Home", "Beauty"].map((cat) => (
              <li key={cat} onClick={() => onSelectCategory(cat)}>
                {cat}
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Customer Policies</h4>
          <ul>
            <li>Contact Us</li>
            <li>FAQ</li>
            <li>Track Orders</li>
            <li>Shipping & Returns</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Useful Links</h4>
          <ul>
            <li>Careers</li>
            <li>Site Map</li>
            <li>Corporate Information</li>
            <li>Gift Cards</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Our Promise</h4>
          <div className="guarantee-box">
            <p>
              <strong>100% ORIGINAL</strong> guarantee for all products listed.
            </p>
            <p>
              <strong>Return within 14 days</strong> of receiving your order.
            </p>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>In case of any concern, Contact Us</span>
        <span>© {new Date().getFullYear()} Myntra Clone — React Demo Project</span>
      </div>
    </footer>
  );
}
