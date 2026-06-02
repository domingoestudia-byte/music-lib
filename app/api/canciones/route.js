import { createSupabaseServerClient } from "@/lib/serverSupabase"

export async function POST(req) {
  const { ids } = await req.json()

  if (!ids || ids.length === 0) {
    return Response.json([])
  }

  const supabase = createSupabaseServerClient()
  if (!supabase) {
    console.error("Supabase no está configurado en el servidor")
    return Response.json([], { status: 500 })
  }

  const { data, error } = await supabase
    .from('canciones')
    .select('*')
    .in('id', ids)

  if (error) {
    console.error(error)
    return Response.json([])
  }

  // Ordenar las canciones en el mismo orden que los ids recibidos
  const cancionesOrdenadas = ids.map(id => data.find(c => c.id === id)).filter(Boolean)

  return Response.json(cancionesOrdenadas)
}