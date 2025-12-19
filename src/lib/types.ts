import type { Timestamp } from 'firebase/firestore';

export type User = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
};

export type Bot = {
  id: string;
  name: string;
  systemPrompt: string;
  primaryColor: string;
  ownerId: string;
  createdAt: Timestamp;
};

export type Message = {
  id: string;
  text: string;
  role: 'user' | 'bot';
  createdAt: Date;
};
