import React, { useState, useEffect, useRef } from 'react';
import { FaComments, FaWindowMinimize, FaTimes, FaPaperPlane, FaArrowLeft, FaUser, FaSignOutAlt } from 'react-icons/fa';
import '../ChatWidget/ChatWidget.css';
import './AdminChatPanel.css';
import { subscribeToConversations, addMessageToConversation, subscribeToConversation, setTypingStatus, subscribeToTypingStatus } from '../../utils/realtimeChat';
import { useAuth } from '../../contexts/AuthContext';
import Login from './Login';

const AdminChatPanel = ({ isOpen, onClose }) => {
  const { currentUser, logout } = useAuth();
  const [view, setView] = useState('list'); // 'list' or 'chat'
  const [selectedChat, setSelectedChat] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const [isUserTyping, setIsUserTyping] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null); // Used for managing typing timeout in useEffect hooks

  // Check authentication status when panel opens
  useEffect(() => {
    if (isOpen) {
      setShowLogin(!currentUser);
    }
  }, [isOpen, currentUser]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Real-time listener for all conversations (only when authenticated)
  useEffect(() => {
    if (isOpen && view === 'list' && currentUser) {
      const unsubscribe = subscribeToConversations((conversations) => {
        setConversations(conversations);
      });
      return () => unsubscribe();
    }
  }, [isOpen, view, currentUser]);

  // Real-time listener for selected chat messages (only when authenticated)
  useEffect(() => {
    if (isOpen && view === 'chat' && selectedChat && currentUser) {
      const unsubscribe = subscribeToConversation(selectedChat.userId, (messages) => {
        setMessages(messages);
      });
      return () => unsubscribe();
    }
  }, [isOpen, view, selectedChat, currentUser]);

  // Real-time listener for user typing status (only when authenticated)
  useEffect(() => {
    if (isOpen && view === 'chat' && selectedChat && currentUser) {
      const unsubscribe = subscribeToTypingStatus(selectedChat.userId, 'user', (isTyping) => {
        setIsUserTyping(isTyping);
      });
      return () => unsubscribe();
    }
  }, [isOpen, view, selectedChat, currentUser]);

  // Handle typing detection for agent
  useEffect(() => {
    if (isOpen && view === 'chat' && selectedChat && currentMessage.trim()) {
      // Set typing status to true immediately
      setTypingStatus(selectedChat.userId, true, 'agent');

      // Clear existing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      // Set typing to false after 3 seconds of no typing
      typingTimeoutRef.current = setTimeout(() => {
        setTypingStatus(selectedChat.userId, false, 'agent');
      }, 3000);
    } else if (isOpen && view === 'chat' && selectedChat && !currentMessage.trim()) {
      // Clear typing when input is empty
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      setTypingStatus(selectedChat.userId, false, 'agent');
    }

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [currentMessage, isOpen, view, selectedChat]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatTime = () => {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const handleChatSelect = (conversation) => {
    setSelectedChat(conversation);
    setView('chat');
  };

  const handleBackToList = () => {
    setView('list');
    setSelectedChat(null);
    setMessages([]);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (currentMessage.trim() && selectedChat) {
      // Clear typing status
      setTypingStatus(selectedChat.userId, false, 'agent');
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      const newMessage = {
        id: Date.now(),
        text: currentMessage,
        sender: 'agent',
        time: formatTime()
      };
      // Optimistically update UI
      const updatedMessages = [...messages, newMessage];
      setMessages(updatedMessages);
      setCurrentMessage('');
      // Save message to Realtime Database
      await addMessageToConversation(selectedChat.userId, newMessage);
    }
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleLoginSuccess = () => {
    setShowLogin(false);
  };

  const handleLogout = async () => {
    // Clear typing status
    if (selectedChat) {
      setTypingStatus(selectedChat.userId, false, 'agent');
    }
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    await logout();
    setShowLogin(true);
    setIsMinimized(false);
    setView('list');
    setSelectedChat(null);
    setMessages([]);
    setCurrentMessage('');
    setIsUserTyping(false);
    setConversations([]);
  };

  const handleClose = () => {
    // Clear typing status
    if (selectedChat) {
      setTypingStatus(selectedChat.userId, false, 'agent');
    }
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    setIsMinimized(false);
    setView('list');
    setSelectedChat(null);
    setMessages([]);
    setCurrentMessage('');
    setIsUserTyping(false);
    onClose();
  };

  const getLastMessagePreview = (conversation) => {
    if (conversation.lastMessage) {
      return conversation.lastMessage.text.length > 50
        ? conversation.lastMessage.text.substring(0, 50) + '...'
        : conversation.lastMessage.text;
    }
    return 'No messages yet';
  };

  const getUnreadCount = (conversation) => {
    // Use unreadCount from conversation if available
    if (conversation.unreadCount !== undefined) {
      return conversation.unreadCount;
    }
    // Fallback: if last message is from user, count as unread
    if (!conversation.lastMessage) return 0;
    return conversation.lastMessage.sender === 'user' ? 1 : 0;
  };

  if (!isOpen) return null;

  // Show login if not authenticated
  if (!currentUser || showLogin) {
    return (
      <div className="admin-chat-panel">
        <div className="chat-popup-header">
          <div className="chat-header-left">
            <div className="chat-status-icon">
              <div className="chat-bubble-icon"><FaComments /></div>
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
    <div className={`admin-chat-panel ${isMinimized ? 'minimized' : ''}`}>
      <div className="chat-popup-header" onClick={isMinimized ? handleMinimize : undefined}>
        <div className="chat-header-left">
          <div className="chat-status-icon">
            <div className="chat-bubble-icon"><FaComments /></div>
            <div className="online-indicator"></div>
          </div>
          <div className="chat-header-text">
            <h3>{view === 'list' ? 'Admin Chat Panel' : selectedChat?.userName || 'Chat'}</h3>
            <p>{view === 'list' ? `${conversations.length} conversations` : selectedChat?.userEmail || ''}</p>
          </div>
        </div>
        <div className="chat-header-right">
          {view === 'chat' && (
            <button 
              className="chat-back-btn" 
              onClick={handleBackToList} 
              title="Back to conversations"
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
          {view === 'list' ? (
            <div className="admin-chat-list">
              <div className="chat-list-header">
                <h3>All Conversations</h3>
                <p>{conversations.length} total</p>
              </div>
              <div className="chat-list-body">
                {conversations.length === 0 ? (
                  <div className="no-conversations">
                    <div className="no-conversations-icon"><FaComments /></div>
                    <p>No conversations yet</p>
                    <span>Messages from users will appear here</span>
                  </div>
                ) : (
                  conversations.map((conversation) => {
                    const unreadCount = getUnreadCount(conversation);
                    return (
                      <div
                        key={conversation.userId}
                        className="chat-list-item"
                        onClick={() => handleChatSelect(conversation)}
                      >
                        <div className="chat-list-item-avatar">
                          <FaUser />
                        </div>
                        <div className="chat-list-item-content">
                          <div className="chat-list-item-header">
                            <h4>{conversation.userName}</h4>
                            <span className="chat-list-item-time">
                              {conversation.lastMessage
                                ? new Date(conversation.lastUpdated).toLocaleTimeString('en-US', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })
                                : ''}
                            </span>
                          </div>
                          <p className="chat-list-item-preview">{getLastMessagePreview(conversation)}</p>
                          <p className="chat-list-item-email">{conversation.userEmail}</p>
                        </div>
                        {unreadCount > 0 && (
                          <div className="chat-list-item-badge">{unreadCount}</div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="chat-info-bar">
                Chatting with {selectedChat?.userName} ({selectedChat?.userEmail})
              </div>
              <div className="chat-popup-body">
                <div className="chat-messages admin-chat-messages">
                  {messages.map((message) => (
                    <div key={message.id} className={`chat-message ${message.sender === 'user' ? 'user-message' : 'agent-message'}`}>
                      <div className="message-bubble">
                        <p className="message-text">{message.text}</p>
                        <span className="message-time">{message.time}</span>
                      </div>
                    </div>
                  ))}
                  {isUserTyping && (
                    <div className="chat-message user-message">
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
                <p className="chat-footer-text">Reply to {selectedChat?.userName}</p>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default AdminChatPanel;
