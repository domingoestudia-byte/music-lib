import { createSupabaseServerClient } from "@/lib/serverSupabase"
import Like from "@/components/Like"
import DetalleCancionAudio from "@/components/DetalleCancionAudio"

function formatearDuracion(segundos) {
  if (!segundos) return null;
  const min = Math.floor(segundos / 60);
  const seg = segundos % 60;
  return `${min}:${seg.toString().padStart(2, "0")}`;
}

export async function generateMetadata({ params }) {
  const { id } = await params
  const supabase = createSupabaseServerClient()
  if (!supabase) {
    return { title: "MusicApp | Canción" }
  }

  const { data } = await supabase.from('canciones').select('titulo').eq('id', id).single()
  return {
    title: data ? `MusicApp | ${data.titulo}` : "MusicApp | Canción",
  }
}

export default async function DetalleCancion({ params }) {
  const { id } = await params
  const supabase = createSupabaseServerClient()

  if (!supabase) {
    return (
      <div className="w-full px-6 py-8 flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-2xl font-bold text-white">Supabase no configurado</h1>
        <p className="text-zinc-400 mt-2">Configura las variables de entorno de Supabase para usar la biblioteca.</p>
      </div>
    )
  }

  const { data: cancion, error } = await supabase
    .from('canciones')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !cancion) {
    return (
      <div className="w-full px-6 py-8 flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-2xl font-bold text-white">Canción no encontrada</h1>
        <p className="text-zinc-400 mt-2">La canción que buscas no existe</p>
      </div>
    )
  }

  const duracion = formatearDuracion(cancion.duracion)

  return (
    <div className="w-full px-6 py-8 max-w-3xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Imagen/icono */}
        <div className="w-full md:w-80 aspect-square bg-zinc-800 rounded-2xl flex items-center justify-center">
          <svg className="w-32 h-32 text-zinc-600" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
            <path d="M400-120q-66 0-113-47t-47-113q0-66 47-113t113-47q23 0 42.5 5.5T480-422v-418h240v160H560v400q0 66-47 113t-113 47Z" />
          </svg>
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white">{cancion.titulo}</h1>
              <p className="text-xl text-zinc-400 mt-1">{cancion.artista}</p>
            </div>
            <Like idCancion={cancion.id} />
          </div>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-zinc-500 text-sm w-24">Álbum</span>
              <span className="text-white">{cancion.album}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-zinc-500 text-sm w-24">Género</span>
              <span className="inline-block bg-zinc-800 text-zinc-300 text-sm px-3 py-1 rounded-full">
                {cancion.genero}
              </span>
            </div>
            {duracion && (
              <div className="flex items-center gap-2">
                <span className="text-zinc-500 text-sm w-24">Duración</span>
                <span className="text-white">{duracion}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <span className="text-zinc-500 text-sm w-24">Añadida</span>
              <span className="text-zinc-400 text-sm">
                {new Date(cancion.created_at).toLocaleDateString("es-ES", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>

            <div className="mt-6">
              <DetalleCancionAudio
                audio_url={cancion.audio_url}
                titulo={cancion.titulo}
                artista={cancion.artista}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}