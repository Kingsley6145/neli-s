import React from 'react';
import './ServicesCTA.css';

const ServicesCTA = () => {
  return (
    <section className="services-cta">
      <div className="services-cta-overlay"></div>
      <div className="services-cta-content">
        <h2 className="services-cta-title">Ready to Get Started?</h2>
        <p className="services-cta-description">
          Contact us today for a free consultation and let us help you choose the right services for your needs.
        </p>
        <button className="services-cta-button">Schedule Free Consultation</button>
      </div>
    </section>
  );
};

export default ServicesCTA;
