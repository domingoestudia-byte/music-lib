"use client";

import { useState, useRef, useEffect } from "react";
import Like from "@/components/Like";
import Link from "next/link";
import Image from "next/image";

function formatearDuracion(segundos) {
  if (!segundos) return null;
  const min = Math.floor(segundos / 60);
  const seg = segundos % 60;
  return `${min}:${seg.toString().padStart(2, "0")}`;
}

export default function TarjetaCancion({ cancionData }) {
  const duracion = formatearDuracion(cancionData.duracion);
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const hasAudio = !!cancionData.audio_url;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => setPlaying(false);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const togglePlay = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
    } else {
      audio.play();
    }
    setPlaying(!playing);
  };

  const formatTime = (sec) => {
    if (!sec || !isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="group relative">
      <Link href={`/cancion/${cancionData.id}`} className="block">
        <article className="music-card">
          <div className="artwork">
            {cancionData.imagen_url ? (
              <Image
                src={cancionData.imagen_url}
                alt={`Portada de ${cancionData.album || cancionData.titulo}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            ) : (
              <svg className="h-20 w-20 text-zinc-500/70" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
                <path d="M400-120q-66 0-113-47t-47-113q0-66 47-113t113-47q23 0 42.5 5.5T480-422v-418h240v160H560v400q0 66-47 113t-113 47Z" />
              </svg>
            )}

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

            {hasAudio && (
              <div className="mt-3">
                <audio ref={audioRef} src={cancionData.audio_url} preload="none" />
                <button
                  type="button"
                  onClick={togglePlay}
                  className="audio-play-btn"
                  aria-label={playing ? "Pausar" : "Reproducir preview"}
                >
                  {playing ? (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path d="M8 5v14l11-7L8 5z" />
                    </svg>
                  )}
                </button>
                {playing && (
                  <span className="ml-2 text-xs text-zinc-500">{formatTime(currentTime)}</span>
                )}
              </div>
            )}
          </div>
        </article>
      </Link>

      <div className="absolute right-2 top-2 z-50 pointer-events-none">
        <span className="pointer-events-auto">
          <Like idCancion={cancionData.id} />
        </span>
      </div>
    </div>
  );
}
