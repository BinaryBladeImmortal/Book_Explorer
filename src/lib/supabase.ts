import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Create client only when configured to avoid crashing the app at startup
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null;

export type Book = {
  id: string;
  title: string;
  author: string;
  genre: string;
  description: string;
  cover_image: string;
  created_at: string;
  updated_at: string;
};
