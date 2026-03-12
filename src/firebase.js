import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";

// Replace this with your actual Firebase config later
const firebaseConfig = {
  apiKey: "AIzaSyCZlW8wVEPg4bATYRcFH5zPCCCERWv7GNg",
  authDomain: "website-builder-storage-1709a.firebaseapp.com",
  projectId: "website-builder-storage-1709a",
  storageBucket: "website-builder-storage-1709a.firebasestorage.app",
  messagingSenderId: "912182218533",
  appId: "1:912182218533:web:bf3e3571a8e8cc23d614cc",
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
