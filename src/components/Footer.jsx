import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";

function Footer() {
  return (
    <footer className="site_footer">
      <div className="footer_container">
        <div className="footer_section">
          <h3>Velvet</h3>
          <p>From timeless outfits to unforgettable scents, we’ve got everything you need.</p>
        </div>

        <div className="footer_section">
          <h4>Quick links</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/search">Shop</Link>
            </li>
            <li>
              <Link to="/favorites">Favorites</Link>
            </li>
            <li>
              <Link to="/cart">Cart</Link>
            </li>
          </ul>
        </div>

        <div className="footer_section">
          <h4>Contact</h4>
          <p>support@velvet.com</p>
          <p>+20 123 456 7890</p>
          <p>Egypt, Cairo</p>
        </div>
      </div>
      <div className="footer_bottom">
        <p>© {new Date().getFullYear()} Flowers Shop. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
