import React, { useState, useEffect, useRef } from 'react';
import { FaComments, FaWindowMinimize, FaTimes, FaPaperPlane } from 'react-icons/fa';
import './ChatWidget.css';
import { saveConversation, addMessageToConversation, generateUserId, subscribeToConversation, setTypingStatus, subscribeToTypingStatus, getConversation } from '../../utils/realtimeChat';
import { sendChatNotificationEmail } from '../../utils/emailService';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isChatStarted, setIsChatStarted] = useState(false);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userId, setUserId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isAgentTyping, setIsAgentTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const formatTime = () => {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const handleStartChat = async (e) => {
    e.preventDefault();
    if (userName.trim() && userEmail.trim()) {
      // Generate user ID from email (email-based identification)
      const emailBasedUserId = generateUserId(userEmail);
      setUserId(emailBasedUserId);
      
      // Send email notification when user starts chat (for all users)
      try {
        await sendChatNotificationEmail(userName, userEmail);
      } catch (error) {
        // Don't block chat if email fails, just log the error
        console.error('Email notification failed:', error);
      }
      
      // Check if conversation already exists for this email
      const existingConversation = await getConversation(emailBasedUserId);
      
      // Check if user has previous messages (returning user)
      const hasPreviousMessages = existingConversation && 
                                  existingConversation.messages && 
                                  existingConversation.messages.length > 0;
      
      if (hasPreviousMessages) {
        // Load existing conversation with previous messages (returning user)
        setIsChatStarted(true);
        setMessages(existingConversation.messages);
      } else {
        // First-time user - create new conversation with welcome message
        setIsChatStarted(true);
        
        // Add automatic welcome message for first-time users
        const welcomeMessage = {
          id: Date.now(),
          text: "Hi! I'm here to help. How can I assist you today?",
          sender: 'agent',
          time: formatTime(),
          timestamp: Date.now()
        };
        const initialMessages = [welcomeMessage];
        // Save conversation to Realtime Database
        await saveConversation(emailBasedUserId, userName, userEmail, initialMessages);
        // Show welcome message in UI immediately
        setMessages(initialMessages);
      }
      
      // Scroll to bottom after loading
      setTimeout(() => {
        scrollToBottom();
      }, 100);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Real-time listener for messages
  useEffect(() => {
    if (isChatStarted && userId && isOpen && !isMinimized) {
      // Subscribe to real-time updates
      const unsubscribe = subscribeToConversation(userId, (messages) => {
        if (messages && Array.isArray(messages)) {
          setMessages(messages);
        }
      });

      return () => unsubscribe(); // Cleanup on unmount
    }
  }, [isChatStarted, userId, isOpen, isMinimized]);

  // Real-time listener for agent typing status
  useEffect(() => {
    if (isChatStarted && userId && isOpen && !isMinimized) {
      const unsubscribe = subscribeToTypingStatus(userId, 'agent', (isTyping) => {
        setIsAgentTyping(isTyping);
      });

      return () => unsubscribe(); // Cleanup on unmount
    }
  }, [isChatStarted, userId, isOpen, isMinimized]);

  // Handle typing detection for user
  useEffect(() => {
    if (isChatStarted && userId && currentMessage.trim()) {
      // Set typing status to true immediately
      setTypingStatus(userId, true, 'user');

      // Clear existing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      // Set typing to false after 3 seconds of no typing
      typingTimeoutRef.current = setTimeout(() => {
        setTypingStatus(userId, false, 'user');
      }, 3000);
    } else if (isChatStarted && userId && !currentMessage.trim()) {
      // Clear typing when input is empty
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      setTypingStatus(userId, false, 'user');
    }

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [currentMessage, isChatStarted, userId]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (currentMessage.trim() && userId) {
      // Clear typing status
      setTypingStatus(userId, false, 'user');
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      const newMessage = {
        id: Date.now(),
        text: currentMessage,
        sender: 'user',
        time: formatTime(),
        timestamp: Date.now()
      };
      setCurrentMessage('');
      // Save message to Realtime Database - real-time listener will update UI
      await addMessageToConversation(userId, newMessage);
    }
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleClose = () => {
    // Clear typing status
    if (userId) {
      setTypingStatus(userId, false, 'user');
    }
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    setIsOpen(false);
    setIsMinimized(false);
    // Reset chat when closed
    setTimeout(() => {
      setIsChatStarted(false);
      setUserName('');
      setUserEmail('');
      setUserId(null);
      setMessages([]);
      setCurrentMessage('');
      setIsAgentTyping(false);
    }, 300);
  };

  return (
    <>
      <div 
        className={`chat-widget ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="chat-icon"><FaComments /></div>
        {!isOpen && <div className="chat-notification"></div>}
      </div>
      {isOpen && (
        <div className={`chat-popup ${isMinimized ? 'minimized' : ''}`}>
          <div className="chat-popup-header" onClick={isMinimized ? handleMinimize : undefined}>
            <div className="chat-header-left">
              <div className="chat-status-icon">
                <div className="chat-bubble-icon"><FaComments /></div>
                <div className="online-indicator"></div>
              </div>
              <div className="chat-header-text">
                <h3>Live Chat</h3>
                <p>We're online</p>
              </div>
            </div>
            <div className="chat-header-right">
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
              {!isChatStarted ? (
            <div className="chat-welcome-screen">
              <div className="welcome-icon-wrapper">
                <div className="welcome-icon"><FaComments /></div>
              </div>
              <h2 className="welcome-title">Welcome to Live Chat!</h2>
              <p className="welcome-subtitle">Let us know who you are to get started</p>
              <form className="welcome-form" onSubmit={handleStartChat}>
                <div className="form-field">
                  <label htmlFor="chat-name" className="form-label">Your Name</label>
                  <input
                    type="text"
                    id="chat-name"
                    className="form-input"
                    placeholder="John Doe"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="chat-email" className="form-label">Your Email</label>
                  <input
                    type="email"
                    id="chat-email"
                    className="form-input"
                    placeholder="john@example.com"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="start-chat-btn">Start Chat</button>
              </form>
            </div>
          ) : (
            <>
              <div className="chat-info-bar">
                Your messages go to our team; replies will appear here.
              </div>
              <div className="chat-popup-body">
                <div className="chat-messages">
                  {messages.map((message) => (
                    <div key={message.id} className={`chat-message ${message.sender === 'user' ? 'user-message' : 'agent-message'}`}>
                      <div className="message-bubble">
                        <p className="message-text">{message.text}</p>
                        <span className="message-time">{message.time}</span>
                      </div>
                    </div>
                  ))}
                  {isAgentTyping && (
                    <div className="chat-message agent-message">
                      <div className="message-bubble typing-indicator">
                        <div className="typing-dots">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </div>
              <div className="chat-popup-footer">
                <form className="chat-input-form" onSubmit={handleSendMessage}>
                  <input
                    type="text"
                    className="chat-input"
                    placeholder="Type your message..."
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                  />
                  <button 
                    type="submit" 
                    className={`chat-send-btn ${currentMessage.trim() ? 'active' : ''}`}
                    disabled={!currentMessage.trim()}
                  >
                    <span className="send-icon"><FaPaperPlane /></span>
                  </button>
                </form>
                <p className="chat-footer-text">Start new conversation</p>
              </div>
            </>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
};

export default ChatWidget;
