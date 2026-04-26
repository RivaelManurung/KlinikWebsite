import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseKey || !supabaseUrl.startsWith('http')) {
    throw new Error("Supabase URL atau Anon Key tidak valid atau belum diisi di .env.local")
  }

  return createBrowserClient(
    supabaseUrl,
    supabaseKey
  )
}
