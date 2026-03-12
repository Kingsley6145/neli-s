// Utility functions for managing chat storage in localStorage

const CHAT_STORAGE_KEY = 'nelis_chat_conversations';

// Get all conversations from localStorage
export const getAllConversations = () => {
  try {
    const stored = localStorage.getItem(CHAT_STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.error('Error reading conversations:', error);
    return {};
  }
};

// Get a specific conversation by user ID
export const getConversation = (userId) => {
  const conversations = getAllConversations();
  return conversations[userId] || null;
};

// Save or update a conversation
export const saveConversation = (userId, userName, userEmail, messages) => {
  try {
    const conversations = getAllConversations();
    const conversation = {
      userId,
      userName,
      userEmail,
      messages,
      lastUpdated: new Date().toISOString(),
      lastMessage: messages.length > 0 ? messages[messages.length - 1] : null
    };
    conversations[userId] = conversation;
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(conversations));
    return conversation;
  } catch (error) {
    console.error('Error saving conversation:', error);
    return null;
  }
};

// Add a message to a conversation
export const addMessageToConversation = (userId, message) => {
  try {
    const conversations = getAllConversations();
    if (!conversations[userId]) {
      return null;
    }
    conversations[userId].messages.push(message);
    conversations[userId].lastUpdated = new Date().toISOString();
    conversations[userId].lastMessage = message;
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(conversations));
    return conversations[userId];
  } catch (error) {
    console.error('Error adding message:', error);
    return null;
  }
};

// Get all conversations sorted by last updated
export const getSortedConversations = () => {
  const conversations = getAllConversations();
  return Object.values(conversations).sort((a, b) => {
    const dateA = new Date(a.lastUpdated);
    const dateB = new Date(b.lastUpdated);
    return dateB - dateA;
  });
};

// Generate a unique user ID
export const generateUserId = () => {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};
