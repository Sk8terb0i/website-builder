import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

let app;
export let db;

// Force it to tell us if initialization fails
try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  console.log("Firebase initialized successfully!");
} catch (error) {
  console.error("FIREBASE INIT ERROR:", error);
}

export const saveProjectToFirebase = async (userId, siteData) => {
  console.log("--> Save button was clicked! Function is running...");
  try {
    if (!db) throw new Error("Database was never initialized!");

    const projectRef = doc(db, "projects", userId);
    await setDoc(projectRef, siteData);
    console.log("SUCCESS: Project saved successfully to Firebase!");
    return true;
  } catch (error) {
    console.error("FIREBASE SAVE ERROR:", error);
    return false;
  }
};
