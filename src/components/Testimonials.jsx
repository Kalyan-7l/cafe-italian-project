// src/components/Testimonials.jsx
import React from 'react';

// A sub-component for a single testimonial card
const TestimonialCard = ({ quote, author }) => {
  return (
    <div className="testimonial-card">
      <p className="testimonial-quote">"{quote}"</p>
      <span className="testimonial-author">- {author}</span>
    </div>
  );
};

const Testimonials = () => {
  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <h2 className="section-title text-center">What Our Customers Say</h2>
        <div className="testimonials-grid">
          <TestimonialCard 
            quote="The best espresso I've had outside of Rome. Absolutely fantastic!" 
            author="John D." 
          />
          <TestimonialCard 
            quote="A wonderful and cozy atmosphere. The tiramisu is a must-try." 
            author="Sarah M." 
          />
          <TestimonialCard 
            quote="Feels like home. The staff is friendly and the food is authentic." 
            author="Mark T." 
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;