import { User, AccessCode } from '@/types';

const HOBBIES = [
  '読書', '映画鑑賞', '旅行', 'カフェ巡り', 'カメラ',
  '料理', 'ゲーム', '筋トレ', 'キャンプ', 'サウナ',
  '音楽鑑賞', 'ダンス', 'お酒', 'ドライブ', 'スポーツ観戦'
];

const GENDERS: ('male' | 'female')[] = ['male', 'female'];

export const generateMockUsers = (count: number): User[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `user-${i + 1}`,
    username: `ユーザー ${i + 1}`,
    age: Math.floor(Math.random() * 15) + 20, // 20-35
    gender: GENDERS[Math.floor(Math.random() * GENDERS.length)],
    bio: `はじめまして！趣味は${HOBBIES[Math.floor(Math.random() * HOBBIES.length)]}です。よろしくお願いします！`,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=user${i + 1}`,
    hobbies: Array.from({ length: 3 }).map(() => HOBBIES[Math.floor(Math.random() * HOBBIES.length)]),
    createdAt: new Date().toISOString(),
  }));
};

export const MOCK_USERS = generateMockUsers(40);

export const MOCK_ACCESS_CODES: AccessCode[] = [
  { id: '1', code: 'AAAA-1111', isUsed: false, createdAt: new Date().toISOString() },
  { id: '2', code: 'TEST-2222', isUsed: true, usedBy: 'user-1', createdAt: new Date().toISOString() },
  { id: '3', code: 'FRIEND-9999', isUsed: false, createdAt: new Date().toISOString() },
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `code-${i + 4}`,
    code: `CODE-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
    isUsed: Math.random() > 0.7,
    createdAt: new Date().toISOString(),
  }))
];
