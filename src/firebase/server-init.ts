
import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './config';

// This is a server-only file.

let firebaseApp: FirebaseApp;

/**
 * Initializes and returns the Firebase app, auth, and firestore instances for SERVER-SIDE use.
 * It ensures that Firebase is initialized only once.
 */
export function initializeFirebaseOnServer() {
  if (!getApps().length) {
    try {
      // Try to initialize using App Hosting env vars
      firebaseApp = initializeApp();
    } catch (e) {
      // Fallback to local config for development
      firebaseApp = initializeApp(firebaseConfig);
    }
  } else {
    firebaseApp = getApp();
  }

  const auth = getAuth(firebaseApp);
  const firestore = getFirestore(firebaseApp);

  return { firebaseApp, auth, firestore };
}
