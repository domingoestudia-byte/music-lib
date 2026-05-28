"use client"

import { useState } from "react"
import ContenedorCanciones from "@/components/ContenedorCanciones"
import BarraBusqueda from "@/components/BarraBusqueda"

export default function Home() {
  const [busqueda, setBusqueda] = useState("")

  return (
    <div className="w-full px-6 py-8 flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-white tracking-tight">Todas las canciones</h1>
        <p className="text-zinc-400 text-sm">Tu biblioteca musical</p>
      </div>
      <BarraBusqueda valor={busqueda} onChange={setBusqueda} />
      <ContenedorCanciones busqueda={busqueda} />
    </div>
  )
}