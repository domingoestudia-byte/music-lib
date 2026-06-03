"use client";

import ReproductorAudio from "@/components/ReproductorAudio";

export default function DetalleCancionAudio({ audio_url, titulo, artista }) {
  if (!audio_url) {
    return (
      <div className="audio-no-preview">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        </svg>
        <span>Preview de audio no disponible</span>
      </div>
    );
  }

  return (
    <ReproductorAudio
      src={audio_url}
      titulo={titulo}
      artista={artista}
    />
  );
}