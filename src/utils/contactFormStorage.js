import { ref, push, get, set, onValue, off } from 'firebase/database';
import { db } from '../config/firebase';

const CONTACT_SUBMISSIONS_PATH = 'contactSubmissions';

// Save a contact form submission to Firebase
export const saveContactSubmission = async (formData) => {
  try {
    const submissionsRef = ref(db, CONTACT_SUBMISSIONS_PATH);
    const submission = {
      fullName: formData.fullName || '',
      email: formData.email || '',
      phone: formData.phone || '',
      service: formData.service || '',
      message: formData.message || '',
      timestamp: Date.now(),
      read: false
    };
    
    await push(submissionsRef, submission);
    return { success: true };
  } catch (error) {
    console.error('Error saving contact submission:', error);
    return { success: false, error: error.message };
  }
};

// Get all contact form submissions
export const getContactSubmissions = async () => {
  try {
    const submissionsRef = ref(db, CONTACT_SUBMISSIONS_PATH);
    const snapshot = await get(submissionsRef);

    if (!snapshot.exists()) {
      return [];
    }

    const submissionsData = snapshot.val();
    const submissions = [];

    Object.keys(submissionsData).forEach(key => {
      const submission = submissionsData[key];
      submissions.push({
        id: key,
        ...submission
      });
    });

    // Sort by timestamp descending (newest first)
    submissions.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

    return submissions;
  } catch (error) {
    console.error('Error getting contact submissions:', error);
    return [];
  }
};

// Real-time listener for contact form submissions
export const subscribeToContactSubmissions = (callback) => {
  try {
    const submissionsRef = ref(db, CONTACT_SUBMISSIONS_PATH);
    
    const handleValue = (snapshot) => {
      const submissions = [];
      if (snapshot.exists()) {
        const submissionsData = snapshot.val();
        Object.keys(submissionsData).forEach(key => {
          const submission = submissionsData[key];
          submissions.push({
            id: key,
            ...submission
          });
        });
        // Sort by timestamp descending (newest first)
        submissions.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      }
      callback(submissions);
    };

    onValue(submissionsRef, handleValue, (error) => {
      console.error('Error in contact submissions subscription:', error);
    });

    // Return unsubscribe function
    return () => off(submissionsRef, 'value', handleValue);
  } catch (error) {
    console.error('Error setting up contact submissions subscription:', error);
    return () => {}; // Return empty unsubscribe function
  }
};

// Mark a submission as read
export const markSubmissionAsRead = async (submissionId) => {
  try {
    const submissionRef = ref(db, `${CONTACT_SUBMISSIONS_PATH}/${submissionId}`);
    const snapshot = await get(submissionRef);
    
    if (snapshot.exists()) {
      const data = snapshot.val();
      await set(submissionRef, {
        ...data,
        read: true
      });
    }
  } catch (error) {
    console.error('Error marking submission as read:', error);
  }
};
