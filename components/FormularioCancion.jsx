"use client"

import { supabase } from "@/lib/clientSupabase"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function FormularioCancion() {
    const [titulo, setTitulo] = useState("")
    const [artista, setArtista] = useState("")
    const [album, setAlbum] = useState("")
    const [genero, setGenero] = useState("Rock")
    const [duracion, setDuracion] = useState("")
    const [mensaje, setMensaje] = useState(null)
    const router = useRouter()
    const [enviando, setEnviando] = useState(false)

    const insertarCancion = async (e) => {
        e.preventDefault()
        setEnviando(true)
        setMensaje(null)

        const { error } = await supabase
            .from('canciones')
            .insert([{
                titulo,
                artista,
                album: album || "Desconocido",
                genero,
                duracion: duracion ? Number(duracion) : null
            }])

        if (error) {
            console.error(error)
            setMensaje({ tipo: "error", texto: "Error al guardar la canción" })
            setEnviando(false)
        } else {
            setMensaje({ tipo: "exito", texto: "¡Canción añadida correctamente!" })
            setTitulo("")
            setArtista("")
            setAlbum("")
            setGenero("Rock")
            setDuracion("")
            setEnviando(false)
            router.refresh()
            setTimeout(() => router.push("/"), 800)
        }
    }

    return (
        <form onSubmit={insertarCancion} className="w-full max-w-lg mx-auto space-y-4">
            <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1">Título *</label>
                <input
                    type="text"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="Nombre de la canción"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1">Artista *</label>
                <input
                    type="text"
                    value={artista}
                    onChange={(e) => setArtista(e.target.value)}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="Nombre del artista"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1">Álbum</label>
                <input
                    type="text"
                    value={album}
                    onChange={(e) => setAlbum(e.target.value)}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="Nombre del álbum"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1">Género *</label>
                <select
                    value={genero}
                    onChange={(e) => setGenero(e.target.value)}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                >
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

            <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1">Duración (segundos)</label>
                <input
                    type="number"
                    value={duracion}
                    onChange={(e) => setDuracion(e.target.value)}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 transition-colors"
                    placeholder="Ej: 240"
                />
            </div>

            <button
                type="submit"
                disabled={enviando}
                className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-all duration-200"
            >
                {enviando ? "Guardando..." : "Añadir Canción"}
            </button>

            {mensaje && (
                <div className={`p-3 rounded-lg text-sm text-center ${
                    mensaje.tipo === "exito"
                        ? "bg-emerald-900/50 text-emerald-300 border border-emerald-700"
                        : "bg-red-900/50 text-red-300 border border-red-700"
                }`}>
                    {mensaje.texto}
                </div>
            )}
        </form>
    )
}