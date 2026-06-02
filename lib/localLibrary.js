const STORAGE_KEY = "musicapp_local_library"

function obtenerBibliotecaLocal() {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch (error) {
    console.error("Error leyendo la biblioteca local:", error)
    return []
  }
}

function guardarBibliotecaLocal(canciones) {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(canciones))
  } catch (error) {
    console.error("Error guardando la biblioteca local:", error)
  }
}

export function obtenerCancionesLocal() {
  const items = obtenerBibliotecaLocal()
  return Array.isArray(items)
    ? items.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    : []
}

export function guardarCancionLocal(cancion) {
  const existing = obtenerBibliotecaLocal()
  const nuevaCancion = {
    id: cancion.id || `local-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    created_at: new Date().toISOString(),
    ...cancion,
  }
  guardarBibliotecaLocal([nuevaCancion, ...existing])
  return nuevaCancion
}

export function obtenerCancionLocal(id) {
  return obtenerBibliotecaLocal().find((item) => item.id === id) || null
}
