import React from 'react';
import './FreeConsultation.css';

const FreeConsultation = () => {
  return (
    <section className="free-consultation">
      <div className="free-consultation-container">
        <div className="free-consultation-content">
          <h2 className="free-consultation-title">Free Consultation</h2>
          <p className="free-consultation-description">
            Schedule a free 30-minute consultation to discuss your accounting needs and learn how we can help your business succeed.
          </p>
          <a href="tel:+12516090487" className="free-consultation-button">
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default FreeConsultation;
