import { createServerClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseKey &&
  !supabaseUrl.includes("test-project.supabase.co") &&
  supabaseKey !== "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test"
)

/**
 * Crea el cliente de Supabase para SERVER COMPONENTS y API ROUTES.
 * Se llama dentro de cada función, no al importar el módulo.
 */
export function createSupabaseServerClient() {
  if (!isSupabaseConfigured) return null

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => [],
      setAll: () => {},
    },
  })
}