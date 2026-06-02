"use client";

import { useState } from "react";
import BarraBusquedaApi from "@/components/BarraBusquedaApi";
import TarjetaApi from "./TarjetaApi";

export default function BuscadorApi() {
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
      const res = await fetch(`/api/musicbrainz?term=${encodeURIComponent(termino)}`);
      if (!res.ok) throw new Error("Error en la respuesta de MusicBrainz");
      const data = await res.json();
      const resultadosApi = (data.recordings || []).map((recording) => {
        const artista =
          recording["artist-credit"]
            ?.map((credit) => credit.name)
            .join(", ")
            .trim() || "Desconocido";

        return {
          trackId: recording.id,
          trackName: recording.title,
          artistName: artista,
          collectionName: recording.releases?.[0]?.title || "Desconocido",
          primaryGenreName: recording.tags?.[0]?.name || "Otro",
          trackTimeMillis: recording.length || null,
          artworkUrl100: null,
        };
      });
      setResultados(resultadosApi);
    } catch (err) {
      console.error(err);
      setError("No se pudo conectar con MusicBrainz. Inténtalo de nuevo.");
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
