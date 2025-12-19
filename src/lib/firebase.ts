// This file is deprecated. Please use the exports from @/firebase for client-side code instead.
import { initializeFirebaseOnServer } from '@/firebase/server-init';

const { firebaseApp: app, auth, firestore: db } = initializeFirebaseOnServer();

export { app, auth, db };
