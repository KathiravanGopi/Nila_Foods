import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <div>
        <h4>Nila Foods</h4>
        <p>
          Premium natural powders, oils, and wellness products for a
          healthier you.
        </p>
      </div>

      <div>
        <h4>Shop</h4>
        <ul>
          <li>
            <Link to="/products">All Products</Link>
          </li>
          <li>
            <Link to="/products?category=powders">
              Natural Powders
            </Link>
          </li>
          <li>
            <Link to="/products?category=oils">
              Essential Oils
            </Link>
          </li>
        </ul>
      </div>

      <div>
        <h4>Support</h4>
        <ul>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
          <li>
            <Link to="/shipping">Shipping Info</Link>
          </li>
          <li>
            <Link to="/returns">Returns</Link>
          </li>
        </ul>
      </div>
    </div>

    <div className="footer-bottom">
      &copy; {new Date().getFullYear()} Nila Foods. All rights reserved.
    </div>
  </footer>
);

export default Footer;