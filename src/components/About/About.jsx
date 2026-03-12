import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2 className="about-title">About NELI'S SOLUTION LLC</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              Since 2019, NELI'S SOLUTION LLC has been providing professional accounting services to businesses and individuals throughout Alabama. We are committed to delivering accurate, timely, and personalized service to each of our clients.
            </p>
            <p className="about-paragraph">
              Our team of experienced professionals stays up-to-date with the latest tax laws and accounting standards to ensure your financial needs are met with the highest level of expertise and integrity.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-box">
              <div className="stat-number">5+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">100+</div>
              <div className="stat-label">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
