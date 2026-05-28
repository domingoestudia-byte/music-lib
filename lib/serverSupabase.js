import { createServerClient } from '@supabase/ssr'

/**
 * Crea el cliente de Supabase para SERVER COMPONENTS y API ROUTES.
 * Se llama dentro de cada función, no al importar el módulo.
 */
export function createSupabaseServerClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Las variables de entorno de Supabase no están configuradas')
  }

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => [],
      setAll: () => {},
    },
  })
}