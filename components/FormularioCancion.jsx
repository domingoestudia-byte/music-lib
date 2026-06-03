"use client";

import { supabase, supabaseConfigured } from "@/lib/clientSupabase";
import { guardarCancionLocal } from "@/lib/localLibrary";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FormularioCancion() {
  const [titulo, setTitulo] = useState("");
  const [artista, setArtista] = useState("");
  const [album, setAlbum] = useState("");
  const [genero, setGenero] = useState("Rock");
  const [duracion, setDuracion] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const router = useRouter();

  const insertarCancion = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setMensaje(null);

    let imagenUrl = null;

    // Buscar carátula si hay artista y álbum
    if (artista && album) {
      try {
        const res = await fetch(
          `/api/cover-art?artist=${encodeURIComponent(artista)}&album=${encodeURIComponent(album)}`
        );
        const data = await res.json();
        imagenUrl = data.imageUrl;
      } catch (err) {
        console.log("No se pudo obtener carátula:", err);
      }
    }

    if (!supabaseConfigured) {
      guardarCancionLocal({
        titulo,
        artista,
        album: album || "Desconocido",
        genero,
        duracion: duracion ? Number(duracion) : null,
        imagen_url: imagenUrl,
      });
      setMensaje({ tipo: "exito", texto: "Canción añadida localmente." });
      setTitulo("");
      setArtista("");
      setAlbum("");
      setGenero("Rock");
      setDuracion("");
      setEnviando(false);
      setTimeout(() => router.push("/"), 800);
      return;
    }

    const { error } = await supabase.from("canciones").insert([
      {
        titulo,
        artista,
        album: album || "Desconocido",
        genero,
        duracion: duracion ? Number(duracion) : null,
        imagen_url: imagenUrl,
      },
    ]);

    if (error) {
      console.error(error);
      setMensaje({ tipo: "error", texto: "Error al guardar la canción." });
      setEnviando(false);
    } else {
      setMensaje({ 
        tipo: "exito", 
        texto: imagenUrl 
          ? "✓ Canción añadida con carátula." 
          : "✓ Canción añadida (sin carátula disponible)." 
      });
      setTitulo("");
      setArtista("");
      setAlbum("");
      setGenero("Rock");
      setDuracion("");
      setEnviando(false);
      router.refresh();
      setTimeout(() => router.push("/"), 800);
    }
  };

  return (
    <form onSubmit={insertarCancion} className="form-card space-y-4">
      <div className="form-field">
        <label className="form-label">Título *</label>
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="form-control"
          placeholder="Nombre de la canción"
          required
        />
      </div>

      <div className="form-field">
        <label className="form-label">Artista *</label>
        <input
          type="text"
          value={artista}
          onChange={(e) => setArtista(e.target.value)}
          className="form-control"
          placeholder="Nombre del artista"
          required
        />
      </div>

      <div className="form-field">
        <label className="form-label">Álbum</label>
        <input
          type="text"
          value={album}
          onChange={(e) => setAlbum(e.target.value)}
          className="form-control"
          placeholder="Nombre del álbum"
        />
      </div>

      <div className="form-field">
        <label className="form-label">Género *</label>
        <select value={genero} onChange={(e) => setGenero(e.target.value)} className="form-control">
          <option value="Rock">Rock</option>
          <option value="Pop">Pop</option>
          <option value="Jazz">Jazz</option>
          <option value="Electrónica">Electrónica</option>
          <option value="Hip Hop">Hip Hop</option>
          <option value="Clásica">Clásica</option>
          <option value="Reggaeton">Reggaeton</option>
          <option value="Otro">Otro</option>
        </select>
      </div>

      <div className="form-field">
        <label className="form-label">Duración (segundos)</label>
        <input
          type="number"
          value={duracion}
          onChange={(e) => setDuracion(e.target.value)}
          className="form-control"
          placeholder="Ej: 240"
        />
      </div>

      <button type="submit" disabled={enviando} className="btn btn-primary w-full disabled:opacity-60">
        {enviando ? "Guardando..." : "Añadir canción"}
      </button>

      {mensaje && (
        <div className={`notice text-center ${mensaje.tipo === "exito" ? "notice-success" : "notice-error"}`}>
          {mensaje.texto}
        </div>
      )}
    </form>
  );
}
