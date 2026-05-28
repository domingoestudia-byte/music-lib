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
    <div className="relative group">
      <Link href={`/cancion/${cancionData.id}`} className="block">
        <article className="relative overflow-hidden rounded-2xl bg-zinc-800 shadow-lg transition-all duration-300 ease-out group-hover:shadow-2xl group-hover:shadow-black/50 group-hover:-translate-y-1">
          {/* Imagen */}
          <div className="relative aspect-square w-full bg-zinc-700 flex items-center justify-center overflow-hidden">
            {/* Icono de nota musical de fondo */}
            <svg
              className="w-20 h-20 text-zinc-600 opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 -960 960 960"
              fill="currentColor"
            >
              <path d="M400-120q-66 0-113-47t-47-113q0-66 47-113t113-47q23 0 42.5 5.5T480-422v-418h240v160H560v400q0 66-47 113t-113 47Z" />
            </svg>

            {/* Overlay hover */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-4 gap-3">
              <span className="text-white text-xs font-semibold uppercase tracking-widest border border-white/30 px-3 py-1 rounded-full">
                Ver ficha
              </span>
              {cancionData.album && (
                <p className="text-zinc-300 text-xs text-center line-clamp-2 leading-relaxed">
                  Álbum: {cancionData.album}
                </p>
              )}
            </div>
          </div>

          {/* Info inferior */}
          <div className="p-3">
            <h2 className="text-white font-semibold text-sm leading-tight line-clamp-2">
              {cancionData.titulo}
            </h2>
            <div className="flex items-center justify-between mt-1">
              <span className="text-zinc-400 text-xs line-clamp-1">
                {cancionData.artista}
              </span>
              {duracion && (
                <span className="text-zinc-500 text-xs">{duracion}</span>
              )}
            </div>
            <div className="mt-1">
              <span className="inline-block bg-zinc-700 text-zinc-400 text-[10px] px-2 py-0.5 rounded-full">
                {cancionData.genero}
              </span>
            </div>
          </div>
        </article>
      </Link>

      {/* Like — fuera del Link para no activar navegación */}
      <div className="absolute top-2 right-2 z-10">
        <Like idCancion={cancionData.id} />
      </div>
    </div>
  );
}