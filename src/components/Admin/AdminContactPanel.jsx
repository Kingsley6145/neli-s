import React, { useState, useEffect } from 'react';
import { FaWindowMinimize, FaTimes, FaEnvelope, FaUser, FaPhone, FaBriefcase, FaComment, FaArrowLeft, FaSignOutAlt } from 'react-icons/fa';
import '../ChatWidget/ChatWidget.css';
import './AdminContactPanel.css';
import { subscribeToContactSubmissions, markSubmissionAsRead } from '../../utils/contactFormStorage';
import { useAuth } from '../../contexts/AuthContext';
import Login from './Login';

const AdminContactPanel = ({ isOpen, onClose }) => {
  const { currentUser, logout } = useAuth();
  const [submissions, setSubmissions] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showLogin, setShowLogin] = useState(true);

  // Check authentication status when panel opens
  useEffect(() => {
    if (isOpen) {
      setShowLogin(!currentUser);
    }
  }, [isOpen, currentUser]);

  // Real-time listener for contact form submissions (only when authenticated)
  useEffect(() => {
    if (isOpen && currentUser) {
      const unsubscribe = subscribeToContactSubmissions((submissions) => {
        setSubmissions(submissions);
      });
      return () => unsubscribe();
    }
  }, [isOpen, currentUser]);

  const handleLoginSuccess = () => {
    setShowLogin(false);
  };

  const handleLogout = async () => {
    await logout();
    setShowLogin(true);
    setSelectedSubmission(null);
    setSubmissions([]);
  };

  const handleSubmissionSelect = async (submission) => {
    setSelectedSubmission(submission);
    // Mark as read when viewed
    if (!submission.read) {
      await markSubmissionAsRead(submission.id);
    }
  };

  const handleBackToList = () => {
    setSelectedSubmission(null);
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleClose = () => {
    setIsMinimized(false);
    setSelectedSubmission(null);
    onClose();
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatServiceName = (service) => {
    if (!service) return 'Not specified';
    const serviceMap = {
      'tax-preparation': 'Tax Preparation & Filing',
      'bookkeeping': 'Bookkeeping Services',
      'financial-consulting': 'Financial Consulting',
      'compliance-auditing': 'Compliance & Auditing',
      'business-formation': 'Business Formation',
      'payroll': 'Payroll Services',
      'tax-planning': 'Tax Planning',
      'other': 'Other'
    };
    return serviceMap[service] || service;
  };

  const unreadCount = submissions.filter(s => !s.read).length;

  if (!isOpen) return null;

  // Show login if not authenticated
  if (!currentUser || showLogin) {
    return (
      <div className="admin-contact-panel">
        <div className="chat-popup-header">
          <div className="chat-header-left">
            <div className="chat-status-icon">
              <div className="chat-bubble-icon"><FaEnvelope /></div>
            </div>
            <div className="chat-header-text">
              <h3>Admin Login</h3>
              <p>Authentication required</p>
            </div>
          </div>
          <div className="chat-header-right">
            <button className="chat-close-btn" onClick={handleClose} title="Close"><FaTimes /></button>
          </div>
        </div>
        <div className="admin-login-wrapper">
          <Login onLoginSuccess={handleLoginSuccess} />
        </div>
      </div>
    );
  }

  return (
    <div className={`admin-contact-panel ${isMinimized ? 'minimized' : ''}`}>
      <div className="chat-popup-header" onClick={isMinimized ? handleMinimize : undefined}>
        <div className="chat-header-left">
          <div className="chat-status-icon">
            <div className="chat-bubble-icon"><FaEnvelope /></div>
            <div className="online-indicator"></div>
          </div>
          <div className="chat-header-text">
            <h3>{selectedSubmission ? 'Contact Submission' : 'Contact Form Submissions'}</h3>
            <p>
              {selectedSubmission 
                ? selectedSubmission.fullName 
                : `${submissions.length} total${unreadCount > 0 ? ` • ${unreadCount} new` : ''}`}
            </p>
          </div>
        </div>
        <div className="chat-header-right">
          {selectedSubmission && (
            <button 
              className="chat-back-btn" 
              onClick={handleBackToList} 
              title="Back to submissions"
            >
              <FaArrowLeft />
            </button>
          )}
          <button 
            className="chat-logout-btn" 
            onClick={handleLogout} 
            title="Logout"
          >
            <FaSignOutAlt />
          </button>
          <button 
            className="chat-minimize-btn" 
            onClick={handleMinimize} 
            title={isMinimized ? "Maximize" : "Minimize"}
          >
            <FaWindowMinimize />
          </button>
          <button className="chat-close-btn" onClick={handleClose} title="Close"><FaTimes /></button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {!selectedSubmission ? (
            <div className="admin-contact-list">
              <div className="chat-list-header">
                <h3>Contact Form Submissions</h3>
                <p>{submissions.length} total</p>
              </div>
              <div className="contact-list-body">
                {submissions.length === 0 ? (
                  <div className="no-conversations">
                    <div className="no-conversations-icon"><FaEnvelope /></div>
                    <p>No submissions yet</p>
                    <span>Contact form submissions will appear here</span>
                  </div>
                ) : (
                  submissions.map((submission) => (
                    <div
                      key={submission.id}
                      className={`contact-list-item ${!submission.read ? 'unread' : ''}`}
                      onClick={() => handleSubmissionSelect(submission)}
                    >
                      <div className="contact-list-item-content">
                        <div className="contact-list-item-header">
                          <h4>{submission.fullName || 'Anonymous'}</h4>
                          <span className="contact-list-item-time">
                            {formatDate(submission.timestamp)}
                          </span>
                        </div>
                        <p className="contact-list-item-email">
                          <FaEnvelope /> {submission.email}
                        </p>
                        {submission.service && (
                          <p className="contact-list-item-service">
                            <FaBriefcase /> {formatServiceName(submission.service)}
                          </p>
                        )}
                        {submission.message && (
                          <p className="contact-list-item-preview">
                            {submission.message.length > 100
                              ? submission.message.substring(0, 100) + '...'
                              : submission.message}
                          </p>
                        )}
                      </div>
                      {!submission.read && (
                        <div className="contact-list-item-badge">New</div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : (
            <div className="contact-detail-view">
              <div className="contact-detail-header">
                <h3>Contact Submission Details</h3>
                <span className="contact-detail-date">{formatDate(selectedSubmission.timestamp)}</span>
              </div>
              <div className="contact-detail-body">
                <div className="contact-detail-field">
                  <div className="contact-detail-label">
                    <FaUser /> Full Name
                  </div>
                  <div className="contact-detail-value">{selectedSubmission.fullName || 'Not provided'}</div>
                </div>

                <div className="contact-detail-field">
                  <div className="contact-detail-label">
                    <FaEnvelope /> Email Address
                  </div>
                  <div className="contact-detail-value">
                    <a href={`mailto:${selectedSubmission.email}`}>{selectedSubmission.email || 'Not provided'}</a>
                  </div>
                </div>

                {selectedSubmission.phone && (
                  <div className="contact-detail-field">
                    <div className="contact-detail-label">
                      <FaPhone /> Phone Number
                    </div>
                    <div className="contact-detail-value">
                      <a href={`tel:${selectedSubmission.phone}`}>{selectedSubmission.phone}</a>
                    </div>
                  </div>
                )}

                {selectedSubmission.service && (
                  <div className="contact-detail-field">
                    <div className="contact-detail-label">
                      <FaBriefcase /> Service Needed
                    </div>
                    <div className="contact-detail-value">{formatServiceName(selectedSubmission.service)}</div>
                  </div>
                )}

                {selectedSubmission.message && (
                  <div className="contact-detail-field">
                    <div className="contact-detail-label">
                      <FaComment /> Message
                    </div>
                    <div className="contact-detail-message">{selectedSubmission.message}</div>
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AdminContactPanel;
