// This file is deprecated. Please use the exports from @/firebase instead.
import { initializeFirebase } from '@/firebase';

const { app, auth, firestore: db } = initializeFirebase();

export { app, auth, db };
