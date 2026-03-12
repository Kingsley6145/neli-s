import React from 'react';
import './AboutHero.css';

const AboutHero = () => {
  return (
    <section className="about-hero">
      <div className="about-hero-overlay"></div>
      <div className="about-hero-content">
        <h1 className="about-hero-title">About NELI'S SOLUTION LLC</h1>
        <p className="about-hero-tagline">
          Your trusted partner for professional accounting services since 2019
        </p>
      </div>
    </section>
  );
};

export default AboutHero;
