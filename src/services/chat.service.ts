import { Message } from '@/types';
import { supabase } from '@/lib/supabase';

export const chatService = {
  getMessages: async (matchId: string): Promise<Message[]> => {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('match_id', matchId)
      .order('created_at', { ascending: true });

    if (error) throw error;

    return data.map(m => ({
      id: m.id,
      matchId: m.match_id,
      senderId: m.sender_id,
      content: m.content,
      createdAt: m.created_at
    }));
  },

  sendMessage: async (matchId: string, senderId: string, content: string): Promise<Message> => {
    const { data, error } = await supabase
      .from('messages')
      .insert([{
        match_id: matchId,
        sender_id: senderId,
        content
      }])
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      matchId: data.match_id,
      senderId: data.sender_id,
      content: data.content,
      createdAt: data.created_at
    };
  },

  subscribeToMessages: (matchId: string, callback: (message: Message) => void) => {
    return supabase
      .channel(`chat:${matchId}`)
      .on('postgres_changes', { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'messages',
        filter: `match_id=eq.${matchId}` 
      }, (payload) => {
        const m = payload.new;
        callback({
          id: m.id,
          matchId: m.match_id,
          senderId: m.sender_id,
          content: m.content,
          createdAt: m.created_at
        });
      })
      .subscribe();
  }
};
