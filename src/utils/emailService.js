import emailjs from '@emailjs/browser';

// EmailJS Configuration
const SERVICE_ID = 'service_uzvjkmv';
const TEMPLATE_ID = 'template_4wrkuok';
const PUBLIC_KEY = '_KMBHCCpRt77V1IvT';

/**
 * Sends an email notification when a user starts a chat
 * @param {string} userName - The name of the user starting the chat
 * @param {string} userEmail - The email of the user starting the chat
 * @returns {Promise<{success: boolean, error?: any}>}
 */
export const sendChatNotificationEmail = async (userName, userEmail) => {
  try {
    const templateParams = {
      user_name: userName,
      user_email: userEmail,
      message: `${userName} (${userEmail}) wants to chat with you. Check your admin panel.`,
    };

    await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
    console.log('Email notification sent successfully');
    return { success: true };
  } catch (error) {
    console.error('Failed to send email notification:', error);
    return { success: false, error };
  }
};
