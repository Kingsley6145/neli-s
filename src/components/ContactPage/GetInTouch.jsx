import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
import './GetInTouch.css';

const GetInTouch = () => {
  return (
    <div className="get-in-touch-section">
      <h2 className="get-in-touch-title">Get in Touch</h2>
      <p className="get-in-touch-description">
        Ready to get started? Contact us today for a free consultation. We're here to help with all your accounting and financial needs.
      </p>
      
      <div className="contact-info-list">
        <div className="contact-info-item">
          <div className="contact-info-icon"><FaMapMarkerAlt /></div>
          <div className="contact-info-content">
            <h3 className="contact-info-label">Address</h3>
            <p className="contact-info-value">
              3281 WESTERN WOODS DRIVE<br />
              MOBILE AL 36618
            </p>
          </div>
        </div>

        <div className="contact-info-item">
          <div className="contact-info-icon"><FaPhone /></div>
          <div className="contact-info-content">
            <h3 className="contact-info-label">Phone</h3>
            <p className="contact-info-value">(251) 609-0487</p>
          </div>
        </div>

        <div className="contact-info-item">
          <div className="contact-info-icon"><FaEnvelope /></div>
          <div className="contact-info-content">
            <h3 className="contact-info-label">Email</h3>
            <p className="contact-info-value">info@nelissolutionllc.com</p>
          </div>
        </div>

        <div className="contact-info-item">
          <div className="contact-info-icon">
            <FaClock />
          </div>
          <div className="contact-info-content">
            <h3 className="contact-info-label">Business Hours</h3>
            <p className="contact-info-value">
              Monday - Friday: 9:00 AM - 5:00 PM<br />
              Saturday: 9:00 AM - 1:00 PM<br />
              Sunday: Closed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetInTouch;
