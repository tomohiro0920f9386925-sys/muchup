import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseKey || supabaseKey.includes('ここに')) {
  console.warn('Supabase Anon Key is not set or invalid. Check your .env.local file.');
}

export const supabase = createClient(supabaseUrl, supabaseKey);
