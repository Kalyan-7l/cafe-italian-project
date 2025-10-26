// src/components/Hero.jsx
import React from 'react';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1 className="hero-title">Welcome to Cafe Italian</h1>
        <p className="hero-subtitle">Experience the true taste of Italy.</p>
        <a href="#menu" className="btn btn-primary">View Our Menu</a>
      </div>
    </section>
  );
};

export default Hero;