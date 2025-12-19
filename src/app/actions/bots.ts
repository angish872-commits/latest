'use server';

import { initializeFirebaseOnServer } from '@/firebase/server-init';
import type { Bot } from '@/lib/types';
import { collection, addDoc, serverTimestamp, getDocs, doc, getDoc, updateDoc, deleteDoc, query, where } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';

const { firestore: db } = initializeFirebaseOnServer();

export async function createBot(data: {
  name: string;
  systemPrompt: string;
  primaryColor: string;
  userId: string; // This is the ownerId
}) {
  try {
    // Assuming a top-level 'tenants' collection for this user if it doesn't exist
    // For simplicity, we'll add bots to a user's collection, not a tenant's
    const botData = {
      botName: data.name,
      systemPersona: data.systemPrompt,
      primaryHexColor: data.primaryColor,
      ownerId: data.userId,
      createdAt: serverTimestamp(),
      // tenantId would be required if we nest under tenants
    };
    // This path is just an example. According to the schema, it should be /tenants/{tenantId}/bots/{botId}
    // We will use a simplified path for now: /bots
    const botCollectionRef = collection(db, 'bots');
    await addDoc(botCollectionRef, botData);
    
    revalidatePath('/dashboard/bots');
    return { success: true, message: 'Bot created successfully' };
  } catch (error: any) {
    return { success: false, message: `Failed to create bot: ${error.message}` };
  }
}

export async function getBots(userId: string): Promise<Bot[]> {
  // According to the schema, bots are under tenants.
  // We will query the top-level 'bots' collection for simplicity for now.
  const botsCollectionRef = collection(db, 'bots');
  const q = query(botsCollectionRef, where('ownerId', '==', userId));
  const querySnapshot = await getDocs(q);
  
  return querySnapshot.docs.map(doc => {
    const data = doc.data();
    return { 
      id: doc.id,
      name: data.botName,
      systemPrompt: data.systemPersona,
      primaryColor: data.primaryHexColor,
      ownerId: data.ownerId,
      createdAt: data.createdAt,
    } as Bot;
  });
}

export async function getBotById(botId: string): Promise<Bot | null> {
    // This action needs to be secured, but for now we fetch directly.
    const botDocRef = doc(db, 'bots', botId);
    const docSnap = await getDoc(botDocRef);
    if (docSnap.exists()) {
      const data = docSnap.data();
      return { 
        id: docSnap.id,
        name: data.botName,
        systemPrompt: data.systemPersona,
        primaryColor: data.primaryHexColor,
        ownerId: data.ownerId,
        createdAt: data.createdAt,
      } as Bot;
    }
    return null;
}

export async function updateBot(botId: string, data: Partial<Omit<Bot, 'id' | 'createdAt' | 'ownerId'>>) {
  const botDocRef = doc(db, 'bots', botId);
  try {
    // Map from app type to db schema
    const updateData: any = {};
    if (data.name) updateData.botName = data.name;
    if (data.systemPrompt) updateData.systemPersona = data.systemPrompt;
    if (data.primaryColor) updateData.primaryHexColor = data.primaryColor;

    await updateDoc(botDocRef, updateData);
    revalidatePath(`/dashboard/bots/${botId}`);
    revalidatePath('/dashboard/bots');
    return { success: true, message: 'Bot updated successfully.' };
  } catch (error: any) {
    return { success: false, message: `Failed to update bot: ${error.message}` };
  }
}

export async function deleteBot(botId: string) {
    const botDocRef = doc(db, 'bots', botId);
    try {
        await deleteDoc(botDocRef);
        revalidatePath('/dashboard/bots');
        return { success: true, message: 'Bot deleted successfully.' };
    } catch (error: any) {
        return { success: false, message: `Failed to delete bot: ${error.message}` };
    }
}
