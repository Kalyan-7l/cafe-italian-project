// src/components/Header.jsx
import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', checkScroll);
    return () => {
      window.removeEventListener('scroll', checkScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };
  
  const closeMenuAndScroll = () => {
    setIsMobileMenuOpen(false);
  };

  const headerClasses = `navbar ${isScrolled ? 'navbar-scrolled' : ''} ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`;

  return (
    <header className={headerClasses}>
      <div className="container">
        <div className="navbar-content">
          <div className="navbar-logo">
            <a href="#home" onClick={closeMenuAndScroll}>Cafe Italian</a>
          </div>
          
          <nav className="navbar-links">
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>

          <nav className="navbar-links-mobile">
            <ul>
              <li><a href="#home" onClick={closeMenuAndScroll}>Home</a></li>
              <li><a href="#menu" onClick={closeMenuAndScroll}>Menu</a></li>
              <li><a href="#about" onClick={closeMenuAndScroll}>About</a></li>
              <li><a href="#contact" onClick={closeMenuAndScroll}>Contact</a></li>
            </ul>
          </nav>

          <div className="navbar-mobile-icon" onClick={toggleMobileMenu}>
            <div className="hamburger-line line-1"></div>
            <div className="hamburger-line line-2"></div>
            <div className="hamburger-line line-3"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;