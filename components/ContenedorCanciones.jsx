"use client"

import { supabase } from "@/lib/clientSupabase"
import { useEffect, useState } from "react"
import TarjetaCancion from "./TarjetaCancion"

export default function ContenedorCanciones({ busqueda = "" }) {
    const [canciones, setCanciones] = useState([])
    const [cargando, setCargando] = useState(true)

    useEffect(() => {
        let mounted = true
        const fetchCanciones = async () => {
            const { data, error } = await supabase
                .from('canciones')
                .select('*')
                .order('created_at', { ascending: false })

            if (!mounted) return

            if (error) {
                console.error(error)
            } else {
                setCanciones(data || [])
            }
            setCargando(false)
        }
        fetchCanciones()
        return () => { mounted = false }
    }, [])

    if (cargando) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            </div>
        )
    }

    const termino = busqueda.trim().toLowerCase()
    const cancionesFiltradas = termino
        ? canciones.filter(c =>
            c.titulo?.toLowerCase().includes(termino) ||
            c.artista?.toLowerCase().includes(termino) ||
            c.album?.toLowerCase().includes(termino)
        )
        : canciones

    return (
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full px-2">
            {cancionesFiltradas.length > 0 ? (
                cancionesFiltradas.map(cancion => (
                    <TarjetaCancion key={cancion.id} cancionData={cancion} />
                ))
            ) : (
                <div className="col-span-full flex flex-col items-center justify-center py-16 text-zinc-500">
                    <svg className="w-16 h-16 mb-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
                        <path d="M400-120q-66 0-113-47t-47-113q0-66 47-113t113-47q23 0 42.5 5.5T480-422v-418h240v160H560v400q0 66-47 113t-113 47Z" />
                    </svg>
                    <p className="text-lg font-medium">
                        {canciones.length === 0 ? "No hay canciones" : "No se encontraron resultados"}
                    </p>
                    <p className="text-sm">
                        {canciones.length === 0 ? "Añade tu primera canción" : "Prueba con otro término de búsqueda"}
                    </p>
                </div>
            )}
        </section>
    )
}