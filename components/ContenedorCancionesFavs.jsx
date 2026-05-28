"use client"
import { useFavoritas } from "@/store/useFavoritasStorage"
import TarjetaCancion from "./TarjetaCancion"
import { useEffect, useState } from "react"

export default function ContenedorCancionesFavs() {
    const favoritas = useFavoritas(state => state.favoritas)
    const [cancionesFavoritas, setCancionesFavoritas] = useState([])
    const [cargando, setCargando] = useState(true)

    useEffect(() => {
        let mounted = true
        const cargarFavoritas = async () => {
            setCargando(true)
            const res = await fetch("/api/canciones", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ids: favoritas })
            })
            const data = await res.json()
            if (!mounted) return
            setCancionesFavoritas(data)
            setCargando(false)
        }
        if (favoritas.length > 0) {
            cargarFavoritas()
        } else {
            setCancionesFavoritas([])
            setCargando(false)
        }
        return () => { mounted = false }
    }, [favoritas])

    if (cargando) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            </div>
        )
    }

    return (
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full px-2">
            {cancionesFavoritas.length > 0 ? (
                cancionesFavoritas.map(c => <TarjetaCancion key={c.id} cancionData={c} />)
            ) : (
                <div className="col-span-full flex flex-col items-center justify-center py-16 text-zinc-500">
                    <svg className="w-16 h-16 mb-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor">
                        <path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Z" />
                    </svg>
                    <p className="text-lg font-medium">No tienes canciones favoritas</p>
                    <p className="text-sm">Usa el corazón en las canciones para añadirlas</p>
                </div>
            )}
        </section>
    )
}