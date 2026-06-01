import { User } from '@/types';
import { supabase } from '@/lib/supabase';

const USERS_KEY = 'muchapp_users';

export const profileService = {
  getProfiles: async (currentUserId?: string): Promise<User[]> => {
    let query = supabase.from('profiles').select('*');
    
    if (currentUserId) {
      query = query.neq('id', currentUserId);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data as User[];
  },

  updateProfile: async (userId: string, userData: Partial<User>): Promise<User> => {
    const { data, error } = await supabase
      .from('profiles')
      .update(userData)
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data as User;
  },

  uploadAvatar: async (userId: string, file: File): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}-${Math.random()}.${fileExt}`;
    const filePath = `avatars/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data: { publicUrl } } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath);

    // Update profile with new avatar URL
    await profileService.updateProfile(userId, { avatar: publicUrl });

    return publicUrl;
  }
};
