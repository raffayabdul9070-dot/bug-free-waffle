import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-column">
              <div className="footer-logo">
                <img src="/logo-main.png" alt="Capital Cuts" className="footer-logo-img" />
              </div>
              <p className="footer-description">
                Premium quality halal chicken delivered fresh to your doorstep. 
                Your trusted partner for farm-fresh meat in Rawalpindi and Islamabad.
              </p>
              <div className="footer-social">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">f</a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">📷</a>
                <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer" className="social-link">📱</a>
              </div>
            </div>

            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/products">Products</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/track-order">Track Order</Link></li>
                <li><Link to="/admin">Admin Login</Link></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Our Products</h4>
              <ul className="footer-links">
                <li><Link to="/products">Premium Cuts</Link></li>
                <li><Link to="/products">Popular Items</Link></li>
                <li><Link to="/products">Marinated Chicken</Link></li>
                <li><Link to="/products">Special Cuts</Link></li>
                <li><Link to="/products">Party Packs</Link></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Contact Info</h4>
              <ul className="footer-contacts">
                <li>
                  <span className="contact-icon">📞</span>
                  <div>
                    <p>+92 300 1234567</p>
                    <p>+92 51 1234567</p>
                  </div>
                </li>
                <li>
                  <span className="contact-icon">📧</span>
                  <div>
                    <p>info@capitalcuts.com</p>
                  </div>
                </li>
                <li>
                  <span className="contact-icon">📍</span>
                  <div>
                    <p>Satellite Town</p>
                    <p>Rawalpindi, Punjab</p>
                  </div>
                </li>
                <li>
                  <span className="contact-icon">🕐</span>
                  <div>
                    <p>Mon - Sun: 8AM - 10PM</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Capital Cuts. All rights reserved.</p>
            <div className="footer-badges">
              <span className="badge">✅ 100% Halal</span>
              <span className="badge">❄️ Fresh Daily</span>
              <span className="badge">🚚 Fast Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
