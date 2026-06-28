import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Inisialisasi client Supabase secara aman.
// Jika env belum diisi, client akan bernilai null dan fallback ke data lokal/mockData secara otomatis.
export const supabase =
  supabaseUrl && supabaseAnonKey && !supabaseUrl.includes("your-project-id")
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;
