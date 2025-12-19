'use server';

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { initializeFirebaseOnServer } from '@/firebase/server-init';
import { z } from 'zod';
import { doc, setDoc } from 'firebase/firestore';

const emailSchema = z.string().email({ message: 'Invalid email address' });
const passwordSchema = z.string().min(6, { message: 'Password must be at least 6 characters long' });

export async function signUpWithEmail(prevState: any, formData: FormData) {
  const { auth, firestore } = initializeFirebaseOnServer();
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const emailValidation = emailSchema.safeParse(email);
  if (!emailValidation.success) {
    return { success: false, message: emailValidation.error.errors[0].message };
  }

  const passwordValidation = passwordSchema.safeParse(password);
  if (!passwordValidation.success) {
    return { success: false, message: passwordValidation.error.errors[0].message };
  }
  
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    // We are not creating a user profile document here, as the firestore.rules
    // are not yet configured to allow it.
    // await setDoc(doc(firestore, 'users', user.uid), {
    //     email: user.email,
    //     id: user.uid,
    // });
    return { success: true, message: 'Sign up successful!' };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function signInWithEmail(prevState: any, formData: FormData) {
    const { auth } = initializeFirebaseOnServer();
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    const emailValidation = emailSchema.safeParse(email);
    if (!emailValidation.success) {
        return { success: false, message: emailValidation.error.errors[0].message };
    }
    
    try {
        await signInWithEmailAndPassword(auth, email, password);
        return { success: true, message: 'Sign in successful!' };
    } catch (error: any) {
        return { success: false, message: 'Invalid email or password.' };
    }
}

export async function handleSignOut() {
    const { auth } = initializeFirebaseOnServer();
    try {
        await signOut(auth);
        return { success: true, message: 'Sign out successful!' };
    } catch (error: any) {
        return { success: false, message: error.message };
    }
}
