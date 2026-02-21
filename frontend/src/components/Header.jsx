import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="dark-header">
      <Link to="/" className="dark-logo-link">
        <h1 className="logo-text">ZYTRIX</h1>
      </Link>

      {/* Desktop Navigation */}
      <nav className="dark-nav desktop-nav">
        <Link 
          to="/" 
          className={`dark-nav-link ${isActive('/') ? 'active' : ''}`}
        >
          Home
        </Link>
        <Link 
          to="/store" 
          className={`dark-nav-link ${isActive('/store') ? 'active' : ''}`}
        >
          Store
        </Link>
        <Link 
          to="/about" 
          className={`dark-nav-link ${isActive('/about') ? 'active' : ''}`}
        >
          About
        </Link>
        <Link 
          to="/contact" 
          className={`dark-nav-link ${isActive('/contact') ? 'active' : ''}`}
        >
          Contact
        </Link>
        <Link 
          to="/disclaimer" 
          className={`dark-nav-link ${isActive('/disclaimer') ? 'active' : ''}`}
        >
          Disclaimer
        </Link>
      </nav>

      {/* Mobile Menu Button */}
      <button 
        className="mobile-menu-button"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="mobile-nav">
          <Link 
            to="/" 
            className={`dark-nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/store" 
            className={`dark-nav-link ${isActive('/store') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Store
          </Link>
          <Link 
            to="/about" 
            className={`dark-nav-link ${isActive('/about') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </Link>
          <Link 
            to="/contact" 
            className={`dark-nav-link ${isActive('/contact') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>
          <Link 
            to="/disclaimer" 
            className={`dark-nav-link ${isActive('/disclaimer') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Disclaimer
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
