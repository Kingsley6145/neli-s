import { 
  ref, 
  set, 
  push, 
  get, 
  onValue, 
  off,
  query,
  orderByChild,
  limitToLast
} from 'firebase/database';
import { db } from '../config/firebase';

const CONVERSATIONS_PATH = 'conversations';
const MESSAGES_PATH = 'messages';

// Encode email to a valid Firebase key (replace invalid characters)
export const encodeEmailToKey = (email) => {
  // Firebase Realtime Database keys cannot contain: . # $ [ ] /
  // Replace these with safe characters
  return email
    .toLowerCase()
    .replace(/\./g, '_dot_')
    .replace(/#/g, '_hash_')
    .replace(/\$/g, '_dollar_')
    .replace(/\[/g, '_lbracket_')
    .replace(/\]/g, '_rbracket_')
    .replace(/\//g, '_slash_')
    .replace(/@/g, '_at_');
};

// Generate user ID from email (email-based identification)
export const generateUserId = (email) => {
  if (!email) {
    // Fallback for backward compatibility
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  return encodeEmailToKey(email);
};

// Save or create a conversation
export const saveConversation = async (userId, userName, userEmail, initialMessages = []) => {
  try {
    const conversationRef = ref(db, `${CONVERSATIONS_PATH}/${userId}`);
    
    // Get existing conversation
    const snapshot = await get(conversationRef);
    const exists = snapshot.exists();
    
    // Check if messages already exist
    const messagesRef = ref(db, `${CONVERSATIONS_PATH}/${userId}/${MESSAGES_PATH}`);
    const messagesSnapshot = await get(messagesRef);
    const hasExistingMessages = messagesSnapshot.exists();

    // Only add initial messages if conversation doesn't exist or has no messages
    if (initialMessages.length > 0 && !hasExistingMessages) {
      // Save initial messages only if no messages exist (first-time user)
      for (const message of initialMessages) {
        const messageToSave = {
          id: message.id || Date.now(),
          text: message.text || '',
          sender: message.sender || 'agent',
          time: message.time || new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          timestamp: message.timestamp || Date.now()
        };
        await push(messagesRef, messageToSave);
      }
      // Wait a moment to ensure Firebase has fully saved all messages
      await new Promise(resolve => setTimeout(resolve, 300));
    }

    const conversationData = {
      userId,
      userName,
      userEmail,
      createdAt: exists ? (snapshot.val().createdAt || Date.now()) : Date.now(),
      lastUpdated: Date.now(),
      lastMessage: initialMessages.length > 0 && !hasExistingMessages 
        ? initialMessages[initialMessages.length - 1] 
        : (exists ? snapshot.val().lastMessage : null)
    };

    // Update conversation metadata
    if (exists) {
      const existingData = snapshot.val();
      await set(conversationRef, {
        ...existingData,
        userName: userName,
        userEmail: userEmail,
        lastUpdated: Date.now()
      });
    } else {
      // Create new conversation
      await set(conversationRef, conversationData);
    }

    return { userId, userName, userEmail, messages: initialMessages };
  } catch (error) {
    console.error('Error saving conversation:', error);
    return null;
  }
};

// Add a message to a conversation
export const addMessageToConversation = async (userId, message) => {
  try {
    // Add message to messages
    const messagesRef = ref(db, `${CONVERSATIONS_PATH}/${userId}/${MESSAGES_PATH}`);
    await push(messagesRef, {
      ...message,
      timestamp: Date.now()
    });

    // Update conversation's last message and lastUpdated
    const conversationRef = ref(db, `${CONVERSATIONS_PATH}/${userId}`);
    const snapshot = await get(conversationRef);
    if (snapshot.exists()) {
      const conversationData = snapshot.val();
      await set(conversationRef, {
        ...conversationData,
        lastMessage: message,
        lastUpdated: Date.now()
      });
    }

    return message;
  } catch (error) {
    console.error('Error adding message:', error);
    return null;
  }
};

// Get a conversation with all messages
export const getConversation = async (userId) => {
  try {
    const conversationRef = ref(db, `${CONVERSATIONS_PATH}/${userId}`);
    const conversationSnap = await get(conversationRef);

    if (!conversationSnap.exists()) {
      return null;
    }

    // Get all messages for this conversation
    const messagesRef = ref(db, `${CONVERSATIONS_PATH}/${userId}/${MESSAGES_PATH}`);
    const messagesSnap = await get(messagesRef);

    const messages = [];
    if (messagesSnap.exists()) {
      const messagesData = messagesSnap.val();
      // Convert object to array and sort by timestamp
      Object.keys(messagesData).forEach(key => {
        const messageData = messagesData[key];
        if (messageData && messageData.text) {
          messages.push({
            id: messageData.id || key,
            text: messageData.text,
            sender: messageData.sender || 'agent',
            time: messageData.time || new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            timestamp: messageData.timestamp || 0
          });
        }
      });
      messages.sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
    }

    const conversationData = conversationSnap.val();
    return {
      userId: conversationData.userId || userId,
      userName: conversationData.userName,
      userEmail: conversationData.userEmail,
      messages: messages,
      lastUpdated: new Date(conversationData.lastUpdated || Date.now()),
      lastMessage: conversationData.lastMessage
    };
  } catch (error) {
    console.error('Error getting conversation:', error);
    return null;
  }
};

// Real-time listener for conversation messages
export const subscribeToConversation = (userId, callback) => {
  try {
    const messagesRef = ref(db, `${CONVERSATIONS_PATH}/${userId}/${MESSAGES_PATH}`);
    
    const handleValue = (snapshot) => {
      const messages = [];
      if (snapshot.exists()) {
        const messagesData = snapshot.val();
        // Convert object to array and sort by timestamp
        Object.keys(messagesData).forEach(key => {
          const messageData = messagesData[key];
          if (messageData) {
            messages.push({
              id: messageData.id || key,
              text: messageData.text || '',
              sender: messageData.sender || 'agent',
              time: messageData.time || new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
              timestamp: messageData.timestamp || 0
            });
          }
        });
        messages.sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
      }
      callback(messages);
    };

    onValue(messagesRef, handleValue, (error) => {
      console.error('Error in conversation subscription:', error);
    });

    // Return unsubscribe function
    return () => off(messagesRef, 'value', handleValue);
  } catch (error) {
    console.error('Error setting up conversation subscription:', error);
    return () => {}; // Return empty unsubscribe function
  }
};

// Real-time listener for all conversations
export const subscribeToConversations = (callback) => {
  try {
    const conversationsRef = ref(db, CONVERSATIONS_PATH);
    
    const handleValue = async (snapshot) => {
      if (!snapshot.exists()) {
        callback([]);
        return;
      }

      const conversationsData = snapshot.val();
      const conversations = [];

      // Process all conversations
      const promises = Object.keys(conversationsData).map(async (userId) => {
        const conversation = conversationsData[userId];
        
        // Get last message
        const messagesRef = ref(db, `${CONVERSATIONS_PATH}/${userId}/${MESSAGES_PATH}`);
        const messagesQuery = query(messagesRef, orderByChild('timestamp'), limitToLast(1));
        const messagesSnap = await get(messagesQuery);
        
        let lastMessage = null;
        if (messagesSnap.exists()) {
          const messagesData = messagesSnap.val();
          const messageKeys = Object.keys(messagesData);
          if (messageKeys.length > 0) {
            const lastKey = messageKeys[messageKeys.length - 1];
            lastMessage = {
              id: lastKey,
              ...messagesData[lastKey]
            };
          }
        } else if (conversation.lastMessage) {
          lastMessage = conversation.lastMessage;
        }

        // Simple unread count: if last message is from user, it's unread
        const unreadCount = lastMessage && lastMessage.sender === 'user' ? 1 : 0;

        return {
          userId,
          userName: conversation.userName,
          userEmail: conversation.userEmail,
          lastUpdated: new Date(conversation.lastUpdated || Date.now()),
          lastMessage: lastMessage,
          unreadCount: unreadCount
        };
      });

      const results = await Promise.all(promises);
      conversations.push(...results);

      // Sort by lastUpdated descending
      conversations.sort((a, b) => b.lastUpdated - a.lastUpdated);
      callback(conversations);
    };

    onValue(conversationsRef, handleValue, (error) => {
      console.error('Error in conversations subscription:', error);
    });

    // Return unsubscribe function
    return () => off(conversationsRef, 'value', handleValue);
  } catch (error) {
    console.error('Error setting up conversations subscription:', error);
    return () => {}; // Return empty unsubscribe function
  }
};

// Set typing status for a user
export const setTypingStatus = async (userId, isTyping, sender = 'user') => {
  try {
    if (!userId) return;
    
    const typingRef = ref(db, `${CONVERSATIONS_PATH}/${userId}/typing/${sender}`);
    if (isTyping) {
      await set(typingRef, {
        isTyping: true,
        timestamp: Date.now()
      });
    } else {
      await set(typingRef, null);
    }
  } catch (error) {
    console.error('Error setting typing status:', error);
  }
};

// Subscribe to typing status changes
export const subscribeToTypingStatus = (userId, sender, callback) => {
  try {
    const typingRef = ref(db, `${CONVERSATIONS_PATH}/${userId}/typing/${sender}`);
    
    const handleValue = (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        // Check if typing is active and recent (within last 5 seconds)
        const isRecent = Date.now() - (data.timestamp || 0) < 5000;
        const isTyping = data.isTyping === true && isRecent;
        callback(isTyping);
      } else {
        callback(false);
      }
    };

    onValue(typingRef, handleValue, (error) => {
      console.error('Error in typing status subscription:', error);
      callback(false);
    });

    // Return unsubscribe function
    return () => off(typingRef, 'value', handleValue);
  } catch (error) {
    console.error('Error setting up typing status subscription:', error);
    return () => {}; // Return empty unsubscribe function
  }
};
