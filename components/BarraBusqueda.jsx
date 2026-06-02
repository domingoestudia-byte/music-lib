"use client";

import { useState } from "react";

export default function BarraBusqueda({ valor, onChange }) {
  const [texto, setTexto] = useState(valor || "");

  const handleChange = (e) => {
    const nuevo = e.target.value;
    setTexto(nuevo);
    onChange(nuevo);
  };

  return (
    <div className="search-box max-w-xl">
      <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
        <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
      </svg>
      <input
        type="text"
        value={texto}
        onChange={handleChange}
        placeholder="Buscar por título, artista o álbum..."
        className="form-control search-input pr-11"
      />
      {texto && (
        <button
          type="button"
          onClick={() => {
            setTexto("");
            onChange("");
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 transition hover:text-white"
          aria-label="Limpiar búsqueda"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor" className="h-5 w-5">
            <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z" />
          </svg>
        </button>
      )}
    </div>
  );
}
