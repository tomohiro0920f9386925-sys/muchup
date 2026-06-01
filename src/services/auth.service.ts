import { User } from '@/types';
import { supabase } from '@/lib/supabase';

const SESSION_KEY = 'muchapp_session_id';

export const authService = {
  getCurrentUser: async (): Promise<User | null> => {
    if (typeof window === 'undefined') return null;
    const userId = localStorage.getItem(SESSION_KEY);
    if (!userId) return null;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (error) {
        console.error('Supabase Auth Check Error:', error);
        return null;
      }

      return data as User;
    } catch (e) {
      console.error('Connection Error:', e);
      return null;
    }
  },

  login: async (username: string): Promise<User> => {
    // 検索を試みる
    const { data: existingUser, error: findError } = await supabase
      .from('profiles')
      .select('*')
      .eq('username', username)
      .maybeSingle();

    if (findError) {
      console.error('Login Find Error:', findError);
      throw new Error(`検索失敗: ${findError.message} (${findError.code})`);
    }

    if (existingUser) {
      localStorage.setItem(SESSION_KEY, existingUser.id);
      return existingUser as User;
    }

    // 登録を試みる
    const newUser = {
      username,
      age: 25,
      gender: 'other',
      bio: 'はじめまして！',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
      hobbies: ['プログラミング'],
    };

    const { data, error: insertError } = await supabase
      .from('profiles')
      .insert([newUser])
      .select()
      .maybeSingle();

    if (insertError) {
      console.error('Signup Insert Error:', insertError);
      throw new Error(`登録失敗: ${insertError.message} (${insertError.code})`);
    }

    if (!data) {
      throw new Error('データの作成に失敗しました（返り値が空です）。RLS設定を確認してください。');
    }

    localStorage.setItem(SESSION_KEY, data.id);
    return data as User;
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(SESSION_KEY);
    }
  }
};
