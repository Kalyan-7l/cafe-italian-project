// src/components/Aboutus.jsx
import React from 'react';
// 1. Import the image
import aboutImage from '../assets/about-image.jpg'; 

const Aboutus = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-image">

            {/* 2. This is the change! */}
            {/* Replace the placeholder div with this img tag */}
            <img src={aboutImage} alt="Inside Cafe Italian" /> 

          </div>
          <div className="about-text">
            <h2 className="section-title">Our Story</h2>
            <p>
              Founded in 2010, Cafe Italian has been a cherished part of the
              Indian community. We believe in fresh ingredients, traditional recipes,
              and a warm, inviting atmosphere and with the very Tasty drinks and Coffee's.
            </p>
            <p>
              Our passion is to bring a little piece of Italy like environment to your table,
              one delicious dish at a time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutus;