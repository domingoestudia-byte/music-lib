"use client";

import { supabase, supabaseConfigured } from "@/lib/clientSupabase";
import { obtenerCancionesLocal } from "@/lib/localLibrary";
import { useEffect, useState } from "react";
import TarjetaCancion from "./TarjetaCancion";

export default function ContenedorCanciones({ busqueda = "" }) {
  const [canciones, setCanciones] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchCanciones = async () => {
      if (!supabaseConfigured) {
        if (!mounted) return;
        setCanciones(obtenerCancionesLocal());
        setCargando(false);
        return;
      }

      const { data, error } = await supabase
        .from("canciones")
        .select("*")
        .order("created_at", { ascending: false });

      if (!mounted) return;

      if (error) {
        console.error(error);
        setCanciones(obtenerCancionesLocal());
      } else {
        setCanciones(data || []);
      }
      setCargando(false);
    };
    fetchCanciones();
    return () => {
      mounted = false;
    };
  }, []);

  if (cargando) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="spinner" />
      </div>
    );
  }

  const termino = busqueda.trim().toLowerCase();
  const cancionesFiltradas = termino
    ? canciones.filter(
        (c) =>
          c.titulo?.toLowerCase().includes(termino) ||
          c.artista?.toLowerCase().includes(termino) ||
          c.album?.toLowerCase().includes(termino),
      )
    : canciones;

  return (
    <section className="song-grid">
      {cancionesFiltradas.length > 0 ? (
        cancionesFiltradas.map((cancion) => <TarjetaCancion key={cancion.id} cancionData={cancion} />)
      ) : (
        <div className="empty-state">
          <svg className="mb-4 h-16 w-16" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
            <path d="M400-120q-66 0-113-47t-47-113q0-66 47-113t113-47q23 0 42.5 5.5T480-422v-418h240v160H560v400q0 66-47 113t-113 47Z" />
          </svg>
          <p className="text-lg font-semibold text-zinc-300">
            {canciones.length === 0 ? "No hay canciones" : "No se encontraron resultados"}
          </p>
          <p className="text-sm">
            {canciones.length === 0 ? "Añade tu primera canción" : "Prueba con otro término de búsqueda"}
          </p>
        </div>
      )}
    </section>
  );
}
