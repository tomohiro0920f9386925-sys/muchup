import { Match } from '@/types';
import { supabase } from '@/lib/supabase';

export const matchService = {
  like: async (fromUserId: string, toUserId: string): Promise<boolean> => {
    // 1. Insert like
    const { error: likeError } = await supabase
      .from('likes')
      .upsert({ from_user_id: fromUserId, to_user_id: toUserId });

    if (likeError) throw likeError;

    // 2. Check for reverse like
    const { data: reverseLike } = await supabase
      .from('likes')
      .select('*')
      .eq('from_user_id', toUserId)
      .eq('to_user_id', fromUserId)
      .maybeSingle();

    if (reverseLike) {
      // ユーザーIDの順序を固定してUNIQUE制約エラーを回避 (user1_id < user2_id)
      const [u1, u2] = [fromUserId, toUserId].sort();

      const { error: matchError } = await supabase
        .from('matches')
        .insert([{ 
          user1_id: u1,
          user2_id: u2
        }]);
      
      // すでにマッチが存在する場合はエラーを無視
      if (matchError && matchError.code !== '23505') throw matchError;
      return true;
    }

    return false;
  },

  getMatches: async (userId: string): Promise<Match[]> => {
    // user1_id または user2_id が自分のIDであるものを取得
    const { data, error } = await supabase
      .from('matches')
      .select('*')
      .or(`user1_id.eq.${userId},user2_id.eq.${userId}`);

    if (error) throw error;
    
    return data.map(m => ({
      id: m.id,
      userIds: [m.user1_id, m.user2_id],
      createdAt: m.created_at
    })) as Match[];
  }
};
