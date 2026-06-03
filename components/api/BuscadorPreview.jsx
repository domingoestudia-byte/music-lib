"use client";

import { useState } from "react";
import BarraBusquedaApi from "@/components/BarraBusquedaApi";
import TarjetaApi from "./TarjetaApi";

export default function BuscadorPreview() {
  const [resultados, setResultados] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [buscado, setBuscado] = useState(false);

  const buscar = async (termino) => {
    if (!termino.trim()) {
      setResultados([]);
      setBuscado(false);
      return;
    }

    setCargando(true);
    setError(null);
    setBuscado(true);

    try {
      const res = await fetch(`/api/deezer-search?term=${encodeURIComponent(termino)}`);
      if (!res.ok) throw new Error("Error en la respuesta de Deezer");
      const data = await res.json();
      const mapped = (data.data || []).map((track) => ({
        trackId: track.id,
        trackName: track.title,
        artistName: track.artist?.name || "Desconocido",
        collectionName: track.album?.title || "Desconocido",
        primaryGenreName: track.album?.genre_id ? String(track.album.genre_id) : "Otro",
        trackTimeMillis: track.duration ? track.duration * 1000 : null,
        previewUrl: track.preview || null,
        artworkUrl100: track.album?.cover_medium || track.album?.cover || null,
      }));
      setResultados(mapped);
    } catch (err) {
      console.error(err);
      setError("No se pudo conectar con Deezer. Inténtalo de nuevo.");
      setResultados([]);
    }

    setCargando(false);
  };

  return (
    <div className="page-stack">
      <BarraBusquedaApi onBuscar={buscar} />

      {error && <div className="notice notice-error text-center">{error}</div>}

      {cargando ? (
        <div className="flex items-center justify-center py-20">
          <div className="spinner" />
        </div>
      ) : (
        <section className="song-grid">
          {resultados.length > 0 ? (
            resultados.map((cancion) => <TarjetaApi key={cancion.trackId} cancionData={cancion} />)
          ) : buscado ? (
            <div className="empty-state">
              <p className="text-lg font-semibold text-zinc-300">No se encontraron resultados</p>
              <p className="text-sm">Prueba con otro término de búsqueda.</p>
            </div>
          ) : (
            <div className="empty-state">
              <p className="text-lg font-semibold text-zinc-300">Busca una canción</p>
              <p className="text-sm">Escribe el nombre de una canción o artista y pulsa Buscar.</p>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
