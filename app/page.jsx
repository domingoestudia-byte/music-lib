"use client";

import { useState } from "react";
import Link from "next/link";
import ContenedorCanciones from "@/components/ContenedorCanciones";
import BarraBusqueda from "@/components/BarraBusqueda";

export default function Home() {
  const [busqueda, setBusqueda] = useState("");

  return (
    <div className="page-shell page-stack">
      <section className="hero-panel">
        <div className="page-stack max-w-4xl">
          <div className="page-header">
            <p className="page-kicker">MusicApp</p>
            <h1 className="page-title">Tu biblioteca musical, ordenada y lista para explorar</h1>
            <p className="page-subtitle">
              Busca artistas, reproduce previews y guarda canciones en una interfaz más clara, rápida y cómoda para navegar.
            </p>
          </div>

          <div className="feature-grid">
            <div className="feature-card">
              <p className="page-kicker">Explora</p>
              <h2 className="mt-2 text-lg">Artistas</h2>
              <p className="mt-2 text-sm leading-6">Encuentra artistas y revisa grabaciones desde MusicBrainz.</p>
            </div>
            <div className="feature-card">
              <p className="page-kicker">Escucha</p>
              <h2 className="mt-2 text-lg">Previews</h2>
              <p className="mt-2 text-sm leading-6">Prueba fragmentos de audio antes de guardarlos en tu colección.</p>
            </div>
            <div className="feature-card">
              <p className="page-kicker">Guarda</p>
              <h2 className="mt-2 text-lg">Favoritos</h2>
              <p className="mt-2 text-sm leading-6">Marca canciones y mantén tu biblioteca personal a mano.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="page-header">
        <h2 className="section-title">Todas las canciones</h2>
        <p className="page-subtitle">Tu biblioteca musical</p>
      </div>

      <div className="action-row">
        <Link href="/buscar-api" className="btn btn-primary">
          Buscar en MusicBrainz
        </Link>
        <Link href="/buscar-previews" className="btn btn-secondary">
          Buscar con audio
        </Link>
        <Link href="/artistas" className="btn btn-ghost">
          Ver artistas
        </Link>
      </div>

      <BarraBusqueda valor={busqueda} onChange={setBusqueda} />
      <ContenedorCanciones busqueda={busqueda} />
    </div>
  );
}
