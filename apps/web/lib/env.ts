// Les variables NEXT_PUBLIC_* doivent être lues avec leur nom complet pour être injectées au build.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';
export const supabaseConfigured = SUPABASE_URL.startsWith('https://') && SUPABASE_KEY.length > 20;
