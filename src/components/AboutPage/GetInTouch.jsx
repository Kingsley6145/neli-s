import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import './GetInTouch.css';

const GetInTouch = () => {
  return (
    <section className="get-in-touch">
      <div className="get-in-touch-container">
        <div className="get-in-touch-header">
          <h2 className="get-in-touch-title">Get in Touch</h2>
          <p className="get-in-touch-subtitle">Ready to work with us? We'd love to hear from you.</p>
        </div>
        <div className="contact-info-grid">
          <div className="contact-item">
            <div className="contact-icon"><FaMapMarkerAlt /></div>
            <h3 className="contact-label">Address</h3>
            <p className="contact-value">
              3281 WESTERN WOODS DRIVE<br />
              MOBILE AL 36618
            </p>
          </div>
          <div className="contact-item">
            <div className="contact-icon"><FaPhone /></div>
            <h3 className="contact-label">Phone</h3>
            <p className="contact-value">(251) 609-0487</p>
          </div>
          <div className="contact-item">
            <div className="contact-icon"><FaEnvelope /></div>
            <h3 className="contact-label">Email</h3>
            <p className="contact-value">info@nelissolutionllc.com</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
