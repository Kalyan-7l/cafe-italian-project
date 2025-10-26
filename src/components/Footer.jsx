// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Cafe Italian</h4>
            <p>Benz Circle,Vijayawada</p>
            <p>mygapulakalyan045@gmail.com</p>
          </div>
          <div className="footer-section">
            <h4>Hours</h4>
            <p>Mon - Fri: 8:00 AM - 10:00 PM</p>
            <p>Sat - Sun: 9:00 AM - 11:00 PM</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#">Facebook</a>
              <a href="#">Instagram</a>
              <a href="#">Twitter</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Cafe Italian. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;