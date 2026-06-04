"use client";

import { useState } from "react";
import Image from "next/image";
import { supabase, supabaseConfigured } from "@/lib/clientSupabase";
import { guardarCancionLocal } from "@/lib/localLibrary";
import { useFavoritas } from "@/store/useFavoritasStorage";

function formatearDuracion(ms) {
  if (!ms) return null;
  const segundos = Math.round(ms / 1000);
  const min = Math.floor(segundos / 60);
  const seg = segundos % 60;
  return `${min}:${seg.toString().padStart(2, "0")}`;
}

function mapearGenero(genero) {
  const mapa = {
    Rock: "Rock",
    Pop: "Pop",
    Jazz: "Jazz",
    Electronic: "Electrónica",
    Dance: "Electrónica",
    "Hip-Hop/Rap": "Hip Hop",
    "Hip Hop": "Hip Hop",
    Classical: "Clásica",
    Reggaeton: "Reggaeton",
    Latino: "Reggaeton",
  };
  return mapa[genero] || "Otro";
}

export default function TarjetaApi({ cancionData }) {
  const [estado, setEstado] = useState("idle");
  const duracion = formatearDuracion(cancionData.trackTimeMillis);
  const anadirFavorita = useFavoritas((state) => state.anadirFavorita);

  const anadirABiblioteca = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (estado === "anadiendo" || estado === "exito") return;
    setEstado("anadiendo");

    try {
      const imagenUrl = cancionData.artworkUrl100 
        ? cancionData.artworkUrl100.replace("100x100bb", "300x300bb")
        : null;

      const payloadBase = {
        titulo: cancionData.trackName,
        artista: cancionData.artistName,
        album: cancionData.collectionName || "Desconocido",
        genero: mapearGenero(cancionData.primaryGenreName),
        duracion: cancionData.trackTimeMillis ? Math.round(cancionData.trackTimeMillis / 1000) : null,
        imagen_url: imagenUrl,
      };

      if (!supabaseConfigured) {
        const guardada = guardarCancionLocal({ ...payloadBase, audio_url: cancionData.previewUrl || null });
        if (guardada?.id) anadirFavorita(guardada.id);
        setEstado("exito");
        return;
      }

      // Primero intentamos insertar con audio_url por si la columna existe
      const payloadCompleto = { ...payloadBase, audio_url: cancionData.previewUrl || null };
      let { data: inserted, error } = await supabase.from("canciones").insert([payloadCompleto]).select();

      // Si falla por columna inexistente (columna audio_url no existe aún), insertamos sin ella
      if (error && error.message?.includes("audio_url")) {
        const result = await supabase.from("canciones").insert([payloadBase]).select();
        inserted = result.data;
        error = result.error;
      }

      // Si el insert fue exitoso, intentamos actualizar con el audio_url (puede fallar si la columna no existe)
      if (!error && inserted && inserted[0] && cancionData.previewUrl) {
        await supabase.from("canciones").update({ audio_url: cancionData.previewUrl }).eq("id", inserted[0].id);
      }

      if (error) {
        console.error(error);
        setEstado("error");
        setTimeout(() => setEstado("idle"), 2000);
      } else {
        // Añadir a favoritos con el ID de la canción insertada
        if (inserted && inserted[0]?.id) {
          anadirFavorita(inserted[0].id);
        }
        setEstado("exito");
      }
    } catch (err) {
      console.error("Error al añadir canción:", err);
      setEstado("error");
      setTimeout(() => setEstado("idle"), 2000);
    }
  };

  const imagen = cancionData.artworkUrl100
    ? cancionData.artworkUrl100.replace("100x100bb", "300x300bb")
    : null;

  return (
    <article className="music-card">
      <div className="artwork">
        {imagen ? (
          <Image
            src={imagen}
            alt={cancionData.trackName}
            fill
            unoptimized
            className="object-cover"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
        ) : (
          <svg className="h-20 w-20 text-zinc-500/70" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
            <path d="M400-120q-66 0-113-47t-47-113q0-66 47-113t113-47q23 0 42.5 5.5T480-422v-418h240v160H560v400q0 66-47 113t-113 47Z" />
          </svg>
        )}
      </div>

      <div className="p-3.5">
        <h2 className="line-clamp-2 min-h-10 text-sm font-bold leading-tight text-white">{cancionData.trackName}</h2>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="line-clamp-1 text-xs text-zinc-400">{cancionData.artistName}</span>
          {duracion && <span className="flex-shrink-0 text-xs text-zinc-500">{duracion}</span>}
        </div>
        <div className="mt-3">
          <span className="pill">{mapearGenero(cancionData.primaryGenreName)}</span>
        </div>

        {cancionData.previewUrl ? (
          <audio 
            controls 
            src={cancionData.previewUrl} 
            className="mt-3 w-full rounded-lg bg-zinc-950/50 border border-white/10"
            preload="none"
          />
        ) : (
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-xs text-zinc-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
            <span>Preview de audio no disponible para esta canción</span>
          </div>
        )}

        <button
          type="button"
          onClick={anadirABiblioteca}
          disabled={estado === "anadiendo" || estado === "exito"}
          className={`btn relative z-10 mt-3 w-full ${
            estado === "exito"
              ? "bg-emerald-600 text-white"
              : estado === "error"
                ? "bg-red-600 text-white"
                : "btn-primary"
          }`}
        >
          {estado === "anadiendo"
            ? "Añadiendo..."
            : estado === "exito"
              ? "Añadida"
              : estado === "error"
                ? "Error"
                : "Añadir"}
        </button>
      </div>
    </article>
  );
}
