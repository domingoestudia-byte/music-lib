import Like from "@/components/Like";
import Link from "next/link";

function formatearDuracion(segundos) {
  if (!segundos) return null;
  const min = Math.floor(segundos / 60);
  const seg = segundos % 60;
  return `${min}:${seg.toString().padStart(2, "0")}`;
}

export default function TarjetaCancion({ cancionData }) {
  const duracion = formatearDuracion(cancionData.duracion);

  return (
    <div className="group relative">
      <Link href={`/cancion/${cancionData.id}`} className="block">
        <article className="music-card">
          <div className="artwork">
            <svg className="h-20 w-20 text-zinc-500/70" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
              <path d="M400-120q-66 0-113-47t-47-113q0-66 47-113t113-47q23 0 42.5 5.5T480-422v-418h240v160H560v400q0 66-47 113t-113 47Z" />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/62 p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <span className="pill border border-white/20 bg-white/10 text-white">Ver ficha</span>
              {cancionData.album && (
                <p className="line-clamp-2 text-center text-xs leading-relaxed text-zinc-300">
                  Álbum: {cancionData.album}
                </p>
              )}
            </div>
          </div>

          <div className="p-3.5">
            <h2 className="line-clamp-2 min-h-10 text-sm font-bold leading-tight text-white">{cancionData.titulo}</h2>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="line-clamp-1 text-xs text-zinc-400">{cancionData.artista}</span>
              {duracion && <span className="flex-shrink-0 text-xs text-zinc-500">{duracion}</span>}
            </div>
            {cancionData.genero && (
              <div className="mt-3">
                <span className="pill">{cancionData.genero}</span>
              </div>
            )}
          </div>
        </article>
      </Link>

      <div className="absolute right-2 top-2 z-10">
        <Like idCancion={cancionData.id} />
      </div>
    </div>
  );
}
