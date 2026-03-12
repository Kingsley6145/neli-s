import React from 'react';
import './ContactHero.css';

const ContactHero = () => {
  return (
    <section className="contact-hero">
      <div className="contact-hero-overlay"></div>
      <div className="contact-hero-content">
        <h1 className="contact-hero-title">Contact Us</h1>
        <p className="contact-hero-subtitle">
          Get in touch with our team for a free consultation and personalized service
        </p>
      </div>
    </section>
  );
};

export default ContactHero;
