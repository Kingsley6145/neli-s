import React from 'react';
import { Link } from 'react-router-dom';
import { FaCheck } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-left">
            <h1 className="hero-title">
              Professional Accounting Services You Can Trust
            </h1>
            <p className="hero-description">
              NELI'S SOLUTION LLC provides comprehensive accounting, tax, and financial consulting services to help your business thrive in today's competitive market.
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn-primary">
                Get Started Today →
              </Link>
              <Link to="/services" className="btn-secondary">
                Our Services
              </Link>
            </div>
          </div>
          <div className="hero-right">
            <div className="why-choose-box">
              <h2 className="why-choose-title">Why Choose Us?</h2>
              <ul className="why-choose-list">
                <li>
                  <span className="checkmark"><FaCheck /></span>
                  Professional tax preparation and filing
                </li>
                <li>
                  <span className="checkmark"><FaCheck /></span>
                  Comprehensive bookkeeping services
                </li>
                <li>
                  <span className="checkmark"><FaCheck /></span>
                  Business formation and consulting
                </li>
                <li>
                  <span className="checkmark"><FaCheck /></span>
                  Payroll processing and management
                </li>
                <li>
                  <span className="checkmark"><FaCheck /></span>
                  Financial statement preparation
                </li>
                <li>
                  <span className="checkmark"><FaCheck /></span>
                  IRS representation and audit support
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
