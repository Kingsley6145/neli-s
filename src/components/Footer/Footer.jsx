import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
import './Footer.css';

const Footer = ({ onNSIconClick }) => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-cta">
        <div className="footer-cta-container">
          <h2 className="cta-title">Ready to Get Started?</h2>
          <p className="cta-description">
            Contact us today for a free consultation and let us help you with all your accounting and financial needs.
          </p>
          <div className="cta-buttons">
            <Link to="/contact" className="cta-btn-primary">
              Contact Us Now →
            </Link>
            <a href="tel:+12513897587" className="cta-btn-secondary">
              Call (251) 389-7587
            </a>
          </div>
        </div>
      </div>
      <div className="footer-main">
        <div className="footer-container">
          <div className="footer-column">
            <h3 className="footer-heading">
              NELI'S SOLUTION LLC
              {/* <span className="company-icon" onClick={onNSIconClick} style={{ cursor: 'pointer' }}>NS</span> */}
              <span className="company-icon">NS</span>
            </h3>
            <p className="footer-text">
              Professional accounting and tax services across Alabama.
            </p>
          </div>
          <div className="footer-column">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3 className="footer-heading">Our Services</h3>
            <ul className="footer-links">
              <li><Link to="/services">Tax Preparation</Link></li>
              <li><Link to="/services">Bookkeeping</Link></li>
              <li><Link to="/services">Financial Consulting</Link></li>
              <li><Link to="/services">Business Formation</Link></li>
              <li><Link to="/services">Payroll Services</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3 className="footer-heading">Contact Information</h3>
            <ul className="footer-contact">
              <li>
                <span className="contact-icon"><FaMapMarkerAlt /></span>
                <a 
                  href="https://www.google.com/maps/search/3281+WESTERN+WOODS+DRIVE+MOBILE+AL+36618" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  3281 WESTERN WOODS DRIVE, MOBILE AL 36618
                </a>
              </li>
              <li>
                <span className="contact-icon"><FaPhone /></span>
                <a href="tel:+12513897587" className="contact-link">
                (251) 389-7587
                </a>
              </li>
              <li>
                <span className="contact-icon"><FaEnvelope /></span>
                <a href="mailto:info@nelissolutionllc.com" className="contact-link">
                  info@nelissolutionllc.com
                </a>
              </li>
              <li>
                <span className="contact-icon"><FaEnvelope /></span>
                <a href="mailto:support@nelissolutionllc.com" className="contact-link">
                  support@nelissolutionllc.com
                </a>
              </li>
              <li>
                <span className="contact-icon"><FaClock /></span>
                <span className="contact-text">
                  Mon - Fri: 9:00 AM - 5:00 PM<br />
                  Sat: 9:00 AM - 1:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
