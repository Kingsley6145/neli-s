import React from 'react';
import './ServicesHero.css';

const ServicesHero = () => {
  return (
    <section className="services-hero">
      <div className="services-hero-overlay"></div>
      <div className="services-hero-content">
        <h1 className="services-hero-title">Our Services</h1>
        <p className="services-hero-description">
          We offer a comprehensive range of accounting and financial services designed to meet all your business and personal financial needs.
        </p>
      </div>
    </section>
  );
};

export default ServicesHero;
