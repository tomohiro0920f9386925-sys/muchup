import { AccessCode } from '@/types';
import { supabase } from '@/lib/supabase';

const GATE_KEY = 'muchapp_gate_passed';

export const accessCodeService = {
  getCodes: async (): Promise<AccessCode[]> => {
    const { data, error } = await supabase
      .from('access_codes')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data.map(c => ({
      id: c.id,
      code: c.code,
      isUsed: c.is_used,
      usedBy: c.used_by,
      createdAt: c.created_at
    })) as AccessCode[];
  },

  validateCode: async (code: string, userId?: string): Promise<boolean> => {
    const { data, error } = await supabase
      .from('access_codes')
      .select('*')
      .eq('code', code)
      .eq('is_used', false)
      .single();

    if (error || !data) return false;

    // Mark as used
    const { error: updateError } = await supabase
      .from('access_codes')
      .update({ is_used: true, used_by: userId })
      .eq('id', data.id);

    if (updateError) return false;

    if (typeof window !== 'undefined') {
      localStorage.setItem(GATE_KEY, 'true');
    }
    return true;
  },

  isGatePassed: (): boolean => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(GATE_KEY) === 'true';
  },

  generateCodes: async (count: number): Promise<AccessCode[]> => {
    const newCodes = Array.from({ length: count }).map(() => ({
      id: crypto.randomUUID(),
      code: `CODE-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      is_used: false,
    }));

    const { data, error } = await supabase
      .from('access_codes')
      .insert(newCodes)
      .select();

    if (error) throw error;
    return data.map(c => ({
      id: c.id,
      code: c.code,
      isUsed: c.is_used,
      usedBy: c.used_by,
      createdAt: c.created_at
    })) as AccessCode[];
  },

  resetGate: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(GATE_KEY);
    }
  }
};
