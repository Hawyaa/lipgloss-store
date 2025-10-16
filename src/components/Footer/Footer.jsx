import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        {/* Main Footer Content */}
        <div className="footer__content">
          {/* Brand Section */}
          <div className="footer__section">
            <h3 className="footer__title">💄 Alora Cosmeticz</h3>
            <p className="footer__description">
              Handmade lip glosses and cosmetics made with love and care. 
              Shine bright with our premium collection.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link">
                <Instagram size={20} />
              </a>
              <a href="#" className="footer__social-link">
                <Facebook size={20} />
              </a>
              <a href="#" className="footer__social-link">
                <Twitter size={20} />
              </a>
              <a href="#" className="footer__social-link">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="footer__section">
            <h4 className="footer__subtitle">Shop</h4>
            <ul className="footer__links">
              <li><a href="/lip-gloss" className="footer__link">Lip Gloss</a></li>
              <li><a href="/lip-scrub" className="footer__link">Lip Scrub</a></li>
              <li><a href="/lip-balm" className="footer__link">Lip Balm</a></li>
              <li><a href="/collections" className="footer__link">All Collections</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="footer__section">
            <h4 className="footer__subtitle">Support</h4>
            <ul className="footer__links">
              <li><a href="/contact" className="footer__link">Contact Us</a></li>
              <li><a href="/shipping" className="footer__link">Shipping Info</a></li>
              <li><a href="/returns" className="footer__link">Returns</a></li>
              <li><a href="/faq" className="footer__link">FAQ</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer__section">
            <h4 className="footer__subtitle">Stay Connected</h4>
            <p className="footer__newsletter-text">
              Get updates on new products and special offers!
            </p>
            <form className="footer__newsletter">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="footer__newsletter-input"
              />
              <button type="submit" className="footer__newsletter-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © 2025 Alora Cosmeticz. All rights reserved.
          </p>
          <div className="footer__legal">
            <a href="/privacy" className="footer__legal-link">Privacy Policy</a>
            <a href="/terms" className="footer__legal-link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;