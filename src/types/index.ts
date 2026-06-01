export type Gender = 'male' | 'female' | 'other';

export interface User {
  id: string;
  username: string;
  age: number;
  gender: Gender;
  bio: string;
  avatar: string;
  hobbies: string[];
  createdAt: string;
}

export interface AccessCode {
  id: string;
  code: string;
  isUsed: boolean;
  usedBy?: string; // user id
  createdAt: string;
}

export interface Match {
  id: string;
  userIds: [string, string];
  createdAt: string;
}

export interface Message {
  id: string;
  matchId: string;
  senderId: string;
  content: string;
  createdAt: string;
}

export interface Session {
  user: User | null;
  accessCode: string | null;
}
