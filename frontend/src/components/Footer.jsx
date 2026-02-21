import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="dark-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-brand">ZYTRIX</h3>
          <p className="footer-tagline">Structured Digital Learning, Simplified.</p>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <div className="footer-links">
            <Link to="/" className="footer-link">Home</Link>
            <Link to="/store" className="footer-link">Store</Link>
            <Link to="/about" className="footer-link">About</Link>
            <Link to="/contact" className="footer-link">Contact</Link>
            <Link to="/disclaimer" className="footer-link">Disclaimer</Link>
          </div>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Connect</h4>
          <div className="footer-social">
            <a 
              href="https://www.instagram.com/tradeandstudy.pdfs?igsh=dGQ4NzdudXc0ZjV3" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-link"
              aria-label="Instagram"
            >
              <Instagram size={20} />
              <span>Instagram</span>
            </a>
            <a 
              href="mailto:zytrix.order@gmail.com" 
              className="footer-social-link"
              aria-label="Email"
            >
              <Mail size={20} />
              <span>zytrix.order@gmail.com</span>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-note">All content is for educational purposes only.</p>
        <p className="footer-copyright">© 2024 Zytrix. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
