"use client";

import { useState } from "react";
import { supabase, supabaseConfigured } from "@/lib/clientSupabase";
import { guardarCancionLocal } from "@/lib/localLibrary";

function formatearDuracion(ms) {
  if (!ms) return null;
  const segundos = Math.round(ms / 1000);
  const min = Math.floor(segundos / 60);
  const seg = segundos % 60;
  return `${min}:${seg.toString().padStart(2, "0")}`;
}

function obtenerArtista(recording) {
  return (
    recording["artist-credit"]
      ?.map((credit) => credit.name)
      .join(", ")
      .trim()
      .replace(/\s+\(feat\..*\)$/i, "") || "Desconocido"
  );
}

export default function ContenedorArtistas() {
  const [termino, setTermino] = useState("");
  const [resultados, setResultados] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [buscado, setBuscado] = useState(false);
  const [detalle, setDetalle] = useState(null);
  const [grabaciones, setGrabaciones] = useState([]);
  const [cancionesDeezer, setCancionesDeezer] = useState([]);
  const [cargandoDetalle, setCargandoDetalle] = useState(false);
  const [errorDetalle, setErrorDetalle] = useState(null);
  const [grabacionStatus, setGrabacionStatus] = useState({});

  const buscar = async (valor) => {
    const texto = valor.trim();
    if (!texto) {
      setResultados([]);
      setBuscado(false);
      setDetalle(null);
      setGrabaciones([]);
      return;
    }

    setCargando(true);
    setError(null);
    setBuscado(true);
    setDetalle(null);
    setGrabaciones([]);
    setCancionesDeezer([]);
    setErrorDetalle(null);

    try {
      const res = await fetch(`/api/musicbrainz-artists?term=${encodeURIComponent(texto)}`);
      if (!res.ok) throw new Error("Error en la respuesta de MusicBrainz");
      const data = await res.json();
      setResultados(data.artists || []);
    } catch (err) {
      console.error(err);
      setError("No se pudo conectar con MusicBrainz. Inténtalo de nuevo.");
      setResultados([]);
    }

    setCargando(false);
  };

  const cargarArtista = async (id) => {
    setDetalle(null);
    setGrabaciones([]);
    setCancionesDeezer([]);
    setErrorDetalle(null);
    setCargandoDetalle(true);

    try {
      const detalleRes = await fetch(`/api/musicbrainz-artist?id=${encodeURIComponent(id)}`);
      if (!detalleRes.ok) throw new Error("Error al cargar los detalles del artista");
      const detalleData = await detalleRes.json();
      const artist = detalleData.artist || null;
      setDetalle(artist);

      const [grabacionesRes, deezerRes] = await Promise.all([
        fetch(`/api/musicbrainz-artist-recordings?artistId=${encodeURIComponent(id)}`),
        artist
          ? fetch(`/api/deezer-artist-search?artistName=${encodeURIComponent(artist.name)}`)
          : Promise.resolve({ ok: false }),
      ]);

      if (!grabacionesRes.ok) throw new Error("Error al cargar las grabaciones del artista");
      const grabacionesData = await grabacionesRes.json();
      setGrabaciones(grabacionesData.recordings || []);

      if (deezerRes.ok) {
        const deezerData = await deezerRes.json();
        setCancionesDeezer(deezerData.data || []);
      }
    } catch (err) {
      console.error(err);
      setErrorDetalle("No fue posible cargar los datos del artista.");
    }

    setCargandoDetalle(false);
  };

  const agregarABiblioteca = async (recording) => {
    setGrabacionStatus((prev) => ({ ...prev, [recording.id]: "saving" }));
    const artista = recording.artist?.name || obtenerArtista(recording);
    const album = recording.album?.title || recording.releases?.[0]?.title || "Desconocido";
    const genero = recording.tags?.[0]?.name || "Otro";
    const duracion = recording.duration ? recording.duration : recording.length ? Math.round(recording.length / 1000) : null;

    if (!supabaseConfigured) {
      guardarCancionLocal({ titulo: recording.title, artista, album, genero, duracion });
      setGrabacionStatus((prev) => ({ ...prev, [recording.id]: "saved" }));
      return;
    }

    const { error } = await supabase.from("canciones").insert([{ titulo: recording.title, artista, album, genero, duracion }]);
    setGrabacionStatus((prev) => ({ ...prev, [recording.id]: error ? "error" : "saved" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await buscar(termino);
  };

  return (
    <div className="page-stack">
      <form onSubmit={handleSubmit} className="search-form">
        <label htmlFor="busqueda-artista" className="sr-only">
          Buscar artista
        </label>
        <input
          id="busqueda-artista"
          type="text"
          value={termino}
          onChange={(e) => setTermino(e.target.value)}
          placeholder="Buscar artista en MusicBrainz..."
          className="form-control"
        />
        <button type="submit" className="btn btn-primary">
          Buscar artistas
        </button>
      </form>

      {!supabaseConfigured && (
        <div className="notice notice-warning">
          Supabase no está configurado. La biblioteca usará el almacenamiento local del navegador.
        </div>
      )}
      {error && <div className="notice notice-error">{error}</div>}

      {cargando ? (
        <div className="flex items-center justify-center py-16">
          <div className="spinner" />
        </div>
      ) : resultados.length > 0 ? (
        <section className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {resultados.map((artista) => (
            <button key={artista.id} type="button" onClick={() => cargarArtista(artista.id)} className="panel-card text-left transition hover:border-emerald-300/40 hover:bg-white/7">
              <p className="truncate text-base font-bold text-white">{artista.name}</p>
              <p className="mt-2 truncate text-sm text-zinc-400">{artista.type || "Artista"}</p>
              {artista.country && <p className="mt-1 text-xs text-zinc-500">País: {artista.country}</p>}
              {artista.disambiguation && <p className="mt-3 line-clamp-2 text-sm leading-6 text-zinc-500">{artista.disambiguation}</p>}
              <p className="mt-4 text-xs font-bold text-emerald-300">Ver detalles y grabaciones</p>
            </button>
          ))}
        </section>
      ) : buscado ? (
        <div className="empty-state">
          <p className="text-lg font-semibold text-zinc-300">No se encontraron artistas</p>
          <p className="text-sm">Prueba con otro nombre de artista.</p>
        </div>
      ) : (
        <div className="empty-state">
          <p className="text-lg font-semibold text-zinc-300">Busca artistas en MusicBrainz</p>
          <p className="text-sm">Escribe un nombre y pulsa Buscar.</p>
        </div>
      )}

      {cargandoDetalle && (
        <div className="flex items-center justify-center py-16">
          <div className="spinner" />
        </div>
      )}

      {errorDetalle && <div className="notice notice-error">{errorDetalle}</div>}

      {detalle && (
        <section className="page-stack">
          <div className="detail-panel">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">{detalle.name}</h2>
                <p className="text-sm text-zinc-400">{detalle.type || "Artista"}</p>
              </div>
              <button type="button" onClick={() => setDetalle(null)} className="btn btn-ghost">
                Cerrar
              </button>
            </div>

            <div className="mt-5 grid gap-3 text-sm text-zinc-400 sm:grid-cols-2">
              {detalle.country && <p>País: {detalle.country}</p>}
              {detalle["life-span"]?.begin && <p>Activo desde: {detalle["life-span"].begin}</p>}
              {detalle.disambiguation && <p className="sm:col-span-2">{detalle.disambiguation}</p>}
            </div>

            {detalle.aliases?.length > 0 && (
              <div className="mt-5">
                <h3 className="text-sm font-bold text-white">Alias</h3>
                <p className="mt-1 text-sm leading-6 text-zinc-400">{detalle.aliases.map((alias) => alias.name).join(", ")}</p>
              </div>
            )}

            {detalle.tags?.length > 0 && (
              <div className="mt-5">
                <h3 className="text-sm font-bold text-white">Etiquetas</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {detalle.tags.slice(0, 8).map((tag) => (
                    <span key={tag.name} className="pill">
                      {tag.name} ({tag.count})
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <RecordingPanel
            title="Grabaciones del artista"
            subtitle="Mira las canciones disponibles y añádelas a tu biblioteca."
            items={grabaciones}
            status={grabacionStatus}
            onSave={agregarABiblioteca}
            empty="No hay grabaciones disponibles para este artista."
            getTitle={(recording) => recording.title}
            getArtist={obtenerArtista}
            getAlbum={(recording) => recording.releases?.[0]?.title}
            getDuration={(recording) => formatearDuracion(recording.length)}
            getExternal={(recording) => ({ href: `https://musicbrainz.org/recording/${recording.id}`, label: "Ver recording" })}
          />

          <RecordingPanel
            title="Canciones con preview"
            subtitle="Pistas encontradas en Deezer para este artista."
            items={cancionesDeezer}
            status={grabacionStatus}
            onSave={agregarABiblioteca}
            empty="No se encontraron pistas con preview para este artista."
            getTitle={(track) => track.title}
            getArtist={(track) => track.artist?.name}
            getAlbum={(track) => track.album?.title}
            getDuration={(track) => (track.duration ? `${Math.floor(track.duration / 60)}:${String(track.duration % 60).padStart(2, "0")}` : null)}
            getExternal={(track) => ({ href: track.link, label: "Ver en Deezer" })}
            renderMedia={(track) =>
              track.preview ? (
                <audio controls className="mt-3 w-full max-w-sm rounded-lg bg-zinc-950">
                  <source src={track.preview} type="audio/mpeg" />
                  Tu navegador no soporta audio.
                </audio>
              ) : null
            }
          />
        </section>
      )}
    </div>
  );
}

function RecordingPanel({ title, subtitle, items, status, onSave, empty, getTitle, getArtist, getAlbum, getDuration, getExternal, renderMedia }) {
  return (
    <div className="detail-panel">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="text-sm text-zinc-500">{subtitle}</p>
      </div>

      {items.length > 0 ? (
        <div className="grid gap-3">
          {items.map((item) => {
            const itemStatus = status[item.id];
            const duration = getDuration(item);
            const external = getExternal(item);

            return (
              <div key={item.id} className="result-row">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-bold text-white">{getTitle(item)}</p>
                    <p className="text-sm text-zinc-400">{getArtist(item)}</p>
                    {getAlbum(item) && <p className="mt-1 text-xs text-zinc-500">Álbum: {getAlbum(item)}</p>}
                    {renderMedia?.(item)}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {duration && <span className="text-xs text-zinc-500">{duration}</span>}
                    {external.href && (
                      <a href={external.href} target="_blank" rel="noreferrer" className="btn btn-ghost min-h-9 px-3 py-2 text-xs">
                        {external.label}
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSave(item)}
                      disabled={itemStatus === "saving" || itemStatus === "saved"}
                      className="btn btn-primary min-h-9 px-3 py-2 text-xs disabled:opacity-70"
                    >
                      {itemStatus === "saving" ? "Guardando..." : itemStatus === "saved" ? "Guardada" : "Añadir"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-zinc-500">{empty}</p>
      )}
    </div>
  );
}
