import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  // We use process.env here directly because this is client-side code
  // and env.ts validation ran on the server.
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
