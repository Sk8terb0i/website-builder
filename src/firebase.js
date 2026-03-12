import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";

// Replace this with your actual Firebase config later
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Helper function to save the site configuration
export const saveProjectToFirebase = async (userId, siteData) => {
  try {
    const projectRef = doc(db, "projects", userId);

    // Attempt to save to Firestore
    await setDoc(projectRef, siteData);

    console.log("Project saved successfully to Firebase!");
    return true;
  } catch (error) {
    // If Firebase blocks it due to security rules, it will log here
    console.error("FIREBASE ERROR: Could not save project.", error.message);
    return false;
  }
};
