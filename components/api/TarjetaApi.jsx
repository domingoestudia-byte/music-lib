"use client"

import { useState } from "react"
import Image from "next/image"
import { supabase } from "@/lib/clientSupabase"

function formatearDuracion(ms) {
  if (!ms) return null
  const segundos = Math.round(ms / 1000)
  const min = Math.floor(segundos / 60)
  const seg = segundos % 60
  return `${min}:${seg.toString().padStart(2, "0")}`
}

function mapearGenero(generoItunes) {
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
  }
  return mapa[generoItunes] || "Otro"
}

export default function TarjetaApi({ cancionData }) {
  const [estado, setEstado] = useState("idle") // idle | anadiendo | exito | error

  const duracion = formatearDuracion(cancionData.trackTimeMillis)

  const anadirABiblioteca = async () => {
    if (estado === "anadiendo" || estado === "exito") return
    setEstado("anadiendo")

    const { error } = await supabase.from("canciones").insert([
      {
        titulo: cancionData.trackName,
        artista: cancionData.artistName,
        album: cancionData.collectionName || "Desconocido",
        genero: mapearGenero(cancionData.primaryGenreName),
        duracion: cancionData.trackTimeMillis
          ? Math.round(cancionData.trackTimeMillis / 1000)
          : null,
      },
    ])

    if (error) {
      console.error(error)
      setEstado("error")
      setTimeout(() => setEstado("idle"), 2000)
    } else {
      setEstado("exito")
    }
  }

  const imagen = cancionData.artworkUrl100
    ? cancionData.artworkUrl100.replace("100x100bb", "300x300bb")
    : null

  return (
    <div className="relative group">
      <article className="relative overflow-hidden rounded-2xl bg-zinc-800 shadow-lg transition-all duration-300 ease-out hover:shadow-2xl hover:shadow-black/50 hover:-translate-y-1">
        {/* Imagen */}
        <div className="relative aspect-square w-full bg-zinc-700 flex items-center justify-center overflow-hidden">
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
            <svg
              className="w-20 h-20 text-zinc-600 opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 -960 960 960"
              fill="currentColor"
            >
              <path d="M400-120q-66 0-113-47t-47-113q0-66 47-113t113-47q23 0 42.5 5.5T480-422v-418h240v160H560v400q0 66-47 113t-113 47Z" />
            </svg>
          )}
        </div>

        {/* Info */}
        <div className="p-3">
          <h2 className="text-white font-semibold text-sm leading-tight line-clamp-2">
            {cancionData.trackName}
          </h2>
          <div className="flex items-center justify-between mt-1">
            <span className="text-zinc-400 text-xs line-clamp-1">
              {cancionData.artistName}
            </span>
            {duracion && (
              <span className="text-zinc-500 text-xs">{duracion}</span>
            )}
          </div>
          <div className="mt-1">
            <span className="inline-block bg-zinc-700 text-zinc-400 text-[10px] px-2 py-0.5 rounded-full">
              {mapearGenero(cancionData.primaryGenreName)}
            </span>
          </div>

          <button
            onClick={anadirABiblioteca}
            disabled={estado === "anadiendo" || estado === "exito"}
            className={`mt-3 w-full py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
              estado === "exito"
                ? "bg-emerald-600 text-white cursor-default"
                : estado === "error"
                ? "bg-red-600 text-white"
                : "bg-emerald-700 hover:bg-emerald-600 text-white"
            }`}
          >
            {estado === "anadiendo"
              ? "Añadiendo..."
              : estado === "exito"
              ? "¡Añadida!"
              : estado === "error"
              ? "Error"
              : "Añadir a biblioteca"}
          </button>
        </div>
      </article>
    </div>
  )
}
