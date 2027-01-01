import { createClient } from '@supabase/supabase-js';

// Mengambil URL dan Anon Public Key dari Environment Variables (Vercel / .env)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Membuat instance koneksi Supabase (akan bernilai null jika kunci belum diisi agar aplikasi tidak error)
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;
