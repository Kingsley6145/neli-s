import React from 'react';
import { FaPhone, FaEnvelope } from 'react-icons/fa';
import './TopBar.css';

const TopBar = () => {
  return (
    <div className="top-bar">
      <div className="top-bar-container">
        <div className="top-bar-left">
          <span className="top-bar-item">
            <FaPhone className="icon-phone" />
            (251) 389-7587
          </span>
          <span className="top-bar-item">
            <FaEnvelope className="icon-email" />
            support@nelissolutionllc.com
          </span>
        </div>
        <div className="top-bar-right">
          <span className="top-bar-address">
            3281 WESTERN WOODS DRIVE, MOBILE AL 36618
          </span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
