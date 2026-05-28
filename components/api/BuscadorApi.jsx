"use client"

import { useState } from "react"
import BarraBusquedaApi from "@/components/BarraBusquedaApi"
import TarjetaApi from "./TarjetaApi"

export default function BuscadorApi() {
  const [resultados, setResultados] = useState([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)
  const [buscado, setBuscado] = useState(false)

  const buscar = async (termino) => {
    if (!termino.trim()) {
      setResultados([])
      setBuscado(false)
      return
    }
    setCargando(true)
    setError(null)
    setBuscado(true)
    try {
      const res = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(termino)}&entity=song&limit=20`
      )
      if (!res.ok) throw new Error("Error en la respuesta de iTunes")
      const data = await res.json()
      setResultados(data.results || [])
    } catch (err) {
      console.error(err)
      setError("No se pudo conectar con iTunes. Inténtalo de nuevo.")
      setResultados([])
    }
    setCargando(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <BarraBusquedaApi onBuscar={buscar} />

      {error && (
        <div className="p-3 rounded-lg text-sm text-center bg-red-900/50 text-red-300 border border-red-700">
          {error}
        </div>
      )}

      {cargando ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full px-2">
          {resultados.length > 0 ? (
            resultados.map((cancion) => (
              <TarjetaApi key={cancion.trackId} cancionData={cancion} />
            ))
          ) : buscado ? (
            <div className="col-span-full flex flex-col items-center justify-center py-16 text-zinc-500">
              <svg className="w-16 h-16 mb-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
                <path d="M400-120q-66 0-113-47t-47-113q0-66 47-113t113-47q23 0 42.5 5.5T480-422v-418h240v160H560v400q0 66-47 113t-113 47Z" />
              </svg>
              <p className="text-lg font-medium">No se encontraron resultados</p>
              <p className="text-sm">Prueba con otro término de búsqueda</p>
            </div>
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center py-16 text-zinc-500">
              <svg className="w-16 h-16 mb-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
                <path d="M400-120q-66 0-113-47t-47-113q0-66 47-113t113-47q23 0 42.5 5.5T480-422v-418h240v160H560v400q0 66-47 113t-113 47Z" />
              </svg>
              <p className="text-lg font-medium">Busca una canción</p>
              <p className="text-sm">Escribe el nombre de una canción o artista y pulsa Buscar</p>
            </div>
          )}
        </section>
      )}
    </div>
  )
}
