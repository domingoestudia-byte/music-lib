"use client";

import { useFavoritas } from "@/store/useFavoritasStorage";

export default function Like({ idCancion }) {
  const favoritas = useFavoritas((state) => state.favoritas);
  const anadirFavorita = useFavoritas((state) => state.anadirFavorita);
  const eliminarFavorita = useFavoritas((state) => state.eliminarFavorita);
  const activa = favoritas.includes(idCancion);

  const toggleFavorita = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!idCancion) return;
    if (activa) {
      eliminarFavorita(idCancion);
    } else {
      anadirFavorita(idCancion);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleFavorita}
      onPointerDown={(e) => e.stopPropagation()}
      aria-label={activa ? "Quitar de favoritos" : "Añadir a favoritos"}
      className="relative z-50 rounded-full border border-white/10 bg-black/45 p-2 text-emerald-300 shadow-lg shadow-black/20 backdrop-blur transition hover:border-emerald-300/50 hover:bg-black/70 active:scale-90"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" className="h-5 w-5 pointer-events-none">
        <path
          d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Z"
          className={activa ? "fill-emerald-300" : "fill-emerald-300/20 stroke-emerald-300"}
        />
      </svg>
    </button>
  );
}
