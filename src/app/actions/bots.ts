'use server';

import { initializeFirebaseOnServer } from '@/firebase/server-init';
import { Bot } from '@/lib/types';
import { collection, addDoc, serverTimestamp, getDocs, doc, getDoc, updateDoc, deleteDoc, query } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';

const { firestore: db } = initializeFirebaseOnServer();

export async function createBot(data: {
  name: string;
  systemPrompt: string;
  primaryColor: string;
  userId: string;
}) {
  try {
    const botCollectionRef = collection(db, 'users', data.userId, 'bots');
    await addDoc(botCollectionRef, {
      ...data,
      createdAt: serverTimestamp(),
    });
    revalidatePath('/dashboard/bots');
    return { success: true, message: 'Bot created successfully' };
  } catch (error: any) {
    return { success: false, message: `Failed to create bot: ${error.message}` };
  }
}

export async function getBots(userId: string): Promise<Bot[]> {
  const botsCollectionRef = collection(db, 'users', userId, 'bots');
  const q = query(botsCollectionRef);
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Bot));
}

export async function getBotById(userId: string, botId: string): Promise<Bot | null> {
  const botDocRef = doc(db, 'users', userId, 'bots', botId);
  const docSnap = await getDoc(botDocRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as Bot;
  }
  return null;
}

export async function updateBot(userId: string, botId: string, data: Partial<Bot>) {
  const botDocRef = doc(db, 'users', userId, 'bots', botId);
  try {
    await updateDoc(botDocRef, data);
    revalidatePath(`/dashboard/bots/${botId}`);
    revalidatePath('/dashboard/bots');
    return { success: true, message: 'Bot updated successfully.' };
  } catch (error: any) {
    return { success: false, message: `Failed to update bot: ${error.message}` };
  }
}

export async function deleteBot(userId: string, botId: string) {
    const botDocRef = doc(db, 'users', userId, 'bots', botId);
    try {
        await deleteDoc(botDocRef);
        revalidatePath('/dashboard/bots');
        return { success: true, message: 'Bot deleted successfully.' };
    } catch (error: any) {
        return { success: false, message: `Failed to delete bot: ${error.message}` };
    }
}
