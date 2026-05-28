# 🎵 Guía del Examen - MusicLib con Supabase + Zustand

Basado en la transformación de **pepeflix** a **biblioteca de música**.

---

## 📋 Estructura del proyecto

```
music-lib/
├── app/
│   ├── api/
│   │   └── canciones/
│   │       └── route.js          ← API route (POST para favoritos)
│   ├── anadir/
│   │   └── page.jsx              ← Página del formulario
│   ├── buscar-api/
│   │   └── page.jsx              ← Página de búsqueda en iTunes (API externa)
│   ├── cancion/
│   │   └── [id]/
│   │       └── page.jsx          ← Detalle de canción (Server Component)
│   ├── favoritos/
│   │   └── page.jsx              ← Página de favoritos
│   ├── layout.jsx                ← Layout con Navbar
│   ├── globals.css               ← Estilos globales
│   └── page.jsx                  ← Home (lista de canciones + búsqueda local)
├── components/
│   ├── api/
│   │   ├── NavbarApi.jsx         ← Copia del Navbar con enlace a /buscar-api
│   │   ├── BuscadorApi.jsx       ← Buscador que usa TarjetaApi con next/image
│   │   └── TarjetaApi.jsx        ← Tarjeta de iTunes usando <Image /> optimizado
│   ├── BarraBusqueda.jsx         ← Input de búsqueda local con lupa y limpiar
│   ├── BarraBusquedaApi.jsx      ← Input de búsqueda para iTunes + botón Buscar
│   ├── ContenedorCanciones.jsx   ← Cliente: fetch + grid + filtro local
│   ├── ContenedorCancionesFavs.jsx← Cliente: favoritos desde API
│   ├── FormularioCancion.jsx     ← Cliente: formulario INSERT + redirect
│   ├── Like.jsx                  ← Botón corazón (Zustand)
│   ├── Navbar.jsx                ← Navegación original
│   └── TarjetaCancion.jsx        ← Tarjeta con Like
├── lib/
│   ├── clientSupabase.js         ← Conexión a Supabase (CLIENTE)
│   └── serverSupabase.js         ← Conexión a Supabase (SERVIDOR)
├── store/
│   └── useFavoritasStorage.js    ← Zustand con persist
└── supabase/
    ├── migrations.sql                      ← SQL base (tabla + RLS + trigger + seed básico)
    ├── migrations_indices.sql              ← Índices B-tree para búsquedas rápidas
    ├── migrations_constraints.sql          ← Constraints CHECK y UNIQUE
    ├── migrations_seed_extended.sql        ← Seed extendido con todos los géneros
    └── migrations_search.sql               ← Full Text Search (FTS) + función RPC
```

---

## 🟢 PARTE 1: Supabase (Tablas, Políticas y Triggers)

### 1.1 Crear la tabla
```sql
CREATE TABLE canciones (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    titulo TEXT NOT NULL,
    artista TEXT NOT NULL,
    album TEXT NOT NULL DEFAULT 'Desconocido',
    genero TEXT NOT NULL DEFAULT 'Otro',
    imagen_url TEXT,
    duracion INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 1.2 Políticas RLS (Row Level Security)
```sql
ALTER TABLE canciones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Lectura pública" ON canciones FOR SELECT USING (true);
CREATE POLICY "Inserción pública" ON canciones FOR INSERT WITH CHECK (true);
CREATE POLICY "Actualización pública" ON canciones FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Eliminación pública" ON canciones FOR DELETE USING (true);
```

### 1.3 Trigger para updated_at
```sql
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_set_updated_at
BEFORE UPDATE ON canciones
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();
```

---

## 🟢 PARTE 2: Conexión a Supabase

### `lib/clientSupabase.js` (Cliente - para Client Components)
```javascript
"use client"

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)
```

> **⚠️ Corrección importante:** Este archivo DEBE llevar `"use client"` porque usa `createClient` de `@supabase/supabase-js` y está diseñado para ejecutarse en el navegador.

### `lib/serverSupabase.js` (Servidor - para Server Components y API Routes)
```javascript
import { createServerClient } from '@supabase/ssr'

export function createSupabaseServerClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Las variables de entorno de Supabase no están configuradas')
  }

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => [],
      setAll: () => {},
    },
  })
}
```

### `.env.local`
```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=tu-clave-publica
```

---

## 🟢 PARTE 3: Zustand (Estado Global para Favoritos)

### `store/useFavoritasStorage.js`
```javascript
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useFavoritas = create(persist(
    set => ({
        favoritas: [],
        añadirFavorita: (idCancion) => set(state => ({
            favoritas: [...state.favoritas, idCancion]
        })),
        eliminarFavorita: (idCancion) => set(state => ({
            favoritas: state.favoritas.filter(f => f !== idCancion)
        }))
    }),
    { name: "favoritas-storage" }
))
```

**Conceptos clave de Zustand:**
- `create()` → crea el store
- `persist()` → guarda en localStorage
- `set()` → actualiza el estado inmutablemente
- `useFavoritas(state => state.favoritas)` → leer desde cualquier componente

---

## 🟢 PARTE 4: Componente Like (Botón Corazón)

### `components/Like.jsx`
```jsx
"use client"
import { useFavoritas } from "@/store/useFavoritasStorage"

export default function Like({ idCancion }) {
  const favoritas = useFavoritas(state => state.favoritas)
  const añadirFavorita = useFavoritas(state => state.añadirFavorita)
  const eliminarFavorita = useFavoritas(state => state.eliminarFavorita)

  const toggleFavorita = (idCancion) => {
    if (favoritas.includes(idCancion)) {
      eliminarFavorita(idCancion)
    } else {
      añadirFavorita(idCancion)
    }
  }

  return (
    <button onClick={() => toggleFavorita(idCancion)}
      className={`... ${favoritas.includes(idCancion) ? "fill-emerald-400" : "fill-emerald-400/20"}`}>
      <svg>...</svg>
    </button>
  )
}
```

**⚠️ Lógica que tienes que saber:** El corazón se rellena si `favoritas.includes(idCancion)`.

---

## 🟢 PARTE 5: Formulario para Añadir Canciones

### `components/FormularioCancion.jsx`
```jsx
"use client"
import { supabase } from "@/lib/clientSupabase"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function FormularioCancion() {
    const router = useRouter()
    const [titulo, setTitulo] = useState("")
    const [artista, setArtista] = useState("")
    const [album, setAlbum] = useState("")
    const [genero, setGenero] = useState("Rock")
    const [duracion, setDuracion] = useState("")
    const [mensaje, setMensaje] = useState(null)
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
        <form onSubmit={insertarCancion}>
            <input value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
            <button type="submit">Añadir Canción</button>
            {mensaje && <p>{mensaje.texto}</p>}
        </form>
    )
}
```

> **⚠️ Corrección importante:** Tras insertar con éxito, se llama a `router.refresh()` para invalidar el caché de la lista de canciones y luego `router.push("/")` para redirigir a la home.

---

## 🟢 PARTE 6: Listar Canciones desde Supabase

### `components/ContenedorCanciones.jsx`
```jsx
"use client"
import { supabase } from "@/lib/clientSupabase"
import { useEffect, useState } from "react"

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
        return <div className="animate-spin ..." />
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
        <section>
            {cancionesFiltradas.map(c => <TarjetaCancion key={c.id} cancionData={c} />)}
        </section>
    )
}
```

**⚠️ Patrón ESENCIAL:** `useEffect` + `useState` + `async/await` para cargar datos. Se usa `mounted` para evitar memory leaks si el componente se desmonta antes de que llegue la respuesta.

---

## 🟢 PARTE 7: Barra de Búsqueda Local

### `components/BarraBusqueda.jsx`
```jsx
"use client"
import { useState } from "react"

export default function BarraBusqueda({ valor, onChange }) {
  const [texto, setTexto] = useState(valor || "")

  const handleChange = (e) => {
    const nuevo = e.target.value
    setTexto(nuevo)
    onChange(nuevo)
  }

  return (
    <div className="relative w-full max-w-md">
      {/* Icono de lupa */}
      <input
        type="text"
        value={texto}
        onChange={handleChange}
        placeholder="Buscar por título, artista o álbum..."
      />
      {texto && (
        <button onClick={() => { setTexto(""); onChange("") }}>
          {/* Icono de limpiar X */}
        </button>
      )}
    </div>
  )
}
```

### `app/page.jsx` (Home con búsqueda)
```jsx
"use client"
import { useState } from "react"
import ContenedorCanciones from "@/components/ContenedorCanciones"
import BarraBusqueda from "@/components/BarraBusqueda"

export default function Home() {
  const [busqueda, setBusqueda] = useState("")

  return (
    <div>
      <h1>Todas las canciones</h1>
      <BarraBusqueda valor={busqueda} onChange={setBusqueda} />
      <ContenedorCanciones busqueda={busqueda} />
    </div>
  )
}
```

> **Lógica:** El estado `busqueda` se eleva a la página y se pasa como prop a `ContenedorCanciones`, que filtra por `titulo`, `artista` o `album`.

---

## 🟢 PARTE 8: Favoritos con API Route

### Flujo completo:
1. Usuario hace clic en ❤️ → se guarda el ID en **Zustand**
2. En página de favoritos → se leen los IDs del store
3. Se envían a `/api/canciones` via POST
4. La API devuelve los datos completos de Supabase

### `app/api/canciones/route.js`
```javascript
import { createSupabaseServerClient } from "@/lib/serverSupabase"

export async function POST(req) {
  const { ids } = await req.json()

  if (!ids || ids.length === 0) {
    return Response.json([])
  }

  const supabase = createSupabaseServerClient()

  const { data, error } = await supabase
    .from('canciones')
    .select('*')
    .in('id', ids)

  if (error) {
    console.error(error)
    return Response.json([])
  }

  const cancionesOrdenadas = ids.map(id => data.find(c => c.id === id)).filter(Boolean)

  return Response.json(cancionesOrdenadas)
}
```

> **⚠️ Corrección importante:** Se usa `createSupabaseServerClient()` (no el cliente del navegador). Además, se añade el header `Content-Type: application/json` en el fetch del cliente.

### `components/ContenedorCancionesFavs.jsx`
```jsx
"use client"
import { useFavoritas } from "@/store/useFavoritasStorage"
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
                headers: { "Content-Type": "application/json" },  // ← IMPORTANTE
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

    return (
        <section>
            {cancionesFavoritas.map(c => <TarjetaCancion key={c.id} cancionData={c} />)}
        </section>
    )
}
```

---

## 🟢 PARTE 9: Server Component - Detalle de Canción

### `app/cancion/[id]/page.jsx`
```jsx
import { createSupabaseServerClient } from "@/lib/serverSupabase"
import Like from "@/components/Like"

export async function generateMetadata({ params }) {
  const { id } = await params
  const supabase = createSupabaseServerClient()
  const { data } = await supabase.from('canciones').select('titulo').eq('id', id).single()
  return {
    title: data ? `MusicLib | ${data.titulo}` : "MusicLib | Canción",
  }
}

export default async function DetalleCancion({ params }) {
  const { id } = await params
  const supabase = createSupabaseServerClient()
  const { data: cancion, error } = await supabase
    .from('canciones')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !cancion) {
    return <div>Canción no encontrada</div>
  }

  return (
    <div>
      <h1>{cancion.titulo}</h1>
      <p>{cancion.artista}</p>
      <Like idCancion={cancion.id} />
    </div>
  )
}
```

> **⚠️ Corrección importante:** En Next.js 15+ `params` es una Promise, por lo que hay que hacer `await params`. Además, en Server Components se debe usar `createSupabaseServerClient` en lugar de importar el cliente del navegador.

---

## 🟢 PARTE 10: Conexión Opcional a API Pública (iTunes)

### Concepto
Se crea una página independiente `/buscar-api` que permite buscar canciones en la API pública de **iTunes** (`https://itunes.apple.com/search`) y añadirlas directamente a la base de datos de Supabase.

### Flujo:
1. Usuario escribe en la barra de búsqueda y pulsa **Buscar**
2. Se hace `fetch` a iTunes con el término de búsqueda
3. Se muestran los resultados en un grid de tarjetas
4. Cada tarjeta tiene un botón **"Añadir a biblioteca"** que hace `INSERT` en Supabase

### `app/buscar-api/page.jsx`
```jsx
import BuscadorApi from "@/components/api/BuscadorApi";

export const metadata = {
  title: "MusicLib | Buscar en iTunes",
  description: "Busca canciones en iTunes y añádelas a tu biblioteca",
};

export default function BuscarApiPage() {
  return (
    <div className="w-full px-6 py-8 flex flex-col gap-6">
      <h1>Buscar canciones</h1>
      <p>Busca en iTunes y añade a tu biblioteca</p>
      <BuscadorApi />
    </div>
  );
}
```

### `components/BarraBusquedaApi.jsx`
```jsx
"use client"
import { useState } from "react"

export default function BarraBusquedaApi({ onBuscar }) {
  const [texto, setTexto] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    onBuscar(texto)
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Buscar en iTunes..."
      />
      <button type="submit">Buscar</button>
    </form>
  )
}
```

### `components/api/BuscadorApi.jsx`
```jsx
"use client"
import { useState } from "react"
import BarraBusquedaApi from "@/components/BarraBusquedaApi"
import TarjetaApi from "./TarjetaApi"

export default function BuscadorApi() {
  const [resultados, setResultados] = useState([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)

  const buscar = async (termino) => {
    if (!termino.trim()) return
    setCargando(true)
    try {
      const res = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(termino)}&entity=song&limit=20`
      )
      const data = await res.json()
      setResultados(data.results || [])
    } catch (err) {
      setError("No se pudo conectar con iTunes")
    }
    setCargando(false)
  }

  return (
    <div>
      <BarraBusquedaApi onBuscar={buscar} />
      {cargando ? <Spinner /> : (
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {resultados.map(c => <TarjetaApi key={c.trackId} cancionData={c} />)}
        </section>
      )}
    </div>
  )
}
```

### `components/api/TarjetaApi.jsx`
```jsx
"use client"
import { useState } from "react"
import Image from "next/image"
import { supabase } from "@/lib/clientSupabase"

function mapearGenero(generoItunes) {
  const mapa = {
    Rock: "Rock",
    Pop: "Pop",
    Jazz: "Jazz",
    Electronic: "Electrónica",
    Dance: "Electrónica",
    "Hip-Hop/Rap": "Hip Hop",
    Classical: "Clásica",
    Reggaeton: "Reggaeton",
    Latino: "Reggaeton",
  }
  return mapa[generoItunes] || "Otro"
}

export default function TarjetaApi({ cancionData }) {
  const [estado, setEstado] = useState("idle")

  const anadirABiblioteca = async () => {
    setEstado("anadiendo")
    const { error } = await supabase.from("canciones").insert([{
      titulo: cancionData.trackName,
      artista: cancionData.artistName,
      album: cancionData.collectionName || "Desconocido",
      genero: mapearGenero(cancionData.primaryGenreName),
      duracion: cancionData.trackTimeMillis
        ? Math.round(cancionData.trackTimeMillis / 1000)
        : null,
    }])
    if (error) setEstado("error")
    else setEstado("exito")
  }

  const imagen = cancionData.artworkUrl100
    ? cancionData.artworkUrl100.replace("100x100bb", "300x300bb")
    : null

  return (
    <div>
      <div className="relative aspect-square w-full">
        {imagen ? (
          <Image
            src={imagen}
            alt={cancionData.trackName}
            fill
            unoptimized
            className="object-cover"
            sizes="(max-width: 640px) 50vw, 20vw"
          />
        ) : (
          <IconoNota />
        )}
      </div>
      <h2>{cancionData.trackName}</h2>
      <p>{cancionData.artistName}</p>
      <button onClick={anadirABiblioteca}>
        {estado === "exito" ? "¡Añadida!" : "Añadir a biblioteca"}
      </button>
    </div>
  )
}
```

**Puntos clave de la integración con iTunes:**
- Se usa `encodeURIComponent(termino)` para sanitizar la búsqueda
- `entity=song` filtra solo canciones
- `trackTimeMillis` se convierte a segundos dividiendo entre 1000
- `artworkUrl100.replace("100x100bb", "300x300bb")` obtiene imágenes más grandes
- Se usa `<Image unoptimized />` porque iTunes no está en la configuración de Next.js
- Se mapean los géneros de iTunes a los del formulario local

---

## 🟢 PARTE 11: Navbar con enlace a API (Copia)

### `components/api/NavbarApi.jsx`
Copia exacta de `Navbar.jsx` con un enlace adicional a `/buscar-api`:

```javascript
const links = [
  { href: "/", label: "Canciones" },
  { href: "/anadir", label: "Añadir" },
  { href: "/favoritos", label: "Favoritos" },
  { href: "/buscar-api", label: "Buscar API" },  // ← NUEVO
];
```

> Esta copia permite tener una versión del Navbar con acceso a la búsqueda de API sin modificar el archivo original.

---

## 🟢 PARTE 12: Migraciones Adicionales (Optimización y Búsqueda)

### ¿Por qué migraciones adicionales?
El archivo `migrations.sql` original crea la tabla, RLS, trigger y un seed básico. Para un proyecto profesional y escalable, es necesario añadir:
- **Índices** para que las consultas no sean lentas con miles de canciones
- **Constraints** para evitar datos corruptos (duraciones negativas, duplicados exactos)
- **Seed extendido** para probar todos los géneros del formulario
- **Full Text Search (FTS)** para buscar directamente en PostgreSQL en lugar de cargar todo al cliente

---

### `supabase/migrations_indices.sql`
```sql
-- Índices B-tree para búsquedas rápidas
CREATE INDEX IF NOT EXISTS idx_canciones_titulo ON canciones (titulo);
CREATE INDEX IF NOT EXISTS idx_canciones_artista ON canciones (artista);
CREATE INDEX IF NOT EXISTS idx_canciones_album ON canciones (album);
CREATE INDEX IF NOT EXISTS idx_canciones_artista_titulo ON canciones (artista, titulo);
CREATE INDEX IF NOT EXISTS idx_canciones_genero ON canciones (genero);
CREATE INDEX IF NOT EXISTS idx_canciones_created_at ON canciones (created_at DESC);
```

**Concepto clave:** Un índice es como un índice alfabético de un libro. Sin índices, PostgreSQL tiene que recorrer TODA la tabla (full table scan) para buscar. Con índices, salta directamente a los registros relevantes.

---

### `supabase/migrations_constraints.sql`
```sql
-- Duración solo puede ser NULL o un número positivo
ALTER TABLE canciones
ADD CONSTRAINT chk_canciones_duracion_positiva
CHECK (duracion IS NULL OR duracion > 0);

-- Evitar duplicados exactos de la misma canción en el mismo álbum
ALTER TABLE canciones
ADD CONSTRAINT uq_canciones_titulo_artista_album
UNIQUE (titulo, artista, album);

-- Titulo y artista no pueden ser cadenas vacías o solo espacios
ALTER TABLE canciones
ADD CONSTRAINT chk_canciones_titulo_no_vacio
CHECK (LENGTH(TRIM(titulo)) > 0);

ALTER TABLE canciones
ADD CONSTRAINT chk_canciones_artista_no_vacio
CHECK (LENGTH(TRIM(artista)) > 0);
```

> **¿Cuándo falla el UNIQUE?** Si intentas insertar dos veces `"Bohemian Rhapsody" - "Queen" - "A Night at the Opera"`, el segundo INSERT dará error. Esto evita duplicados accidentales.

---

### `supabase/migrations_seed_extended.sql`
Seed con canciones reales que cubren **todos los géneros del formulario**: Rock, Pop, Jazz, Electrónica, Hip Hop, Clásica, Reggaeton y Otro.

```sql
INSERT INTO canciones (titulo, artista, album, genero, duracion) VALUES
('Stairway to Heaven', 'Led Zeppelin', 'Led Zeppelin IV', 'Rock', 482),
('Thriller', 'Michael Jackson', 'Thriller', 'Pop', 357),
('So What', 'Miles Davis', 'Kind of Blue', 'Jazz', 434),
('Get Lucky', 'Daft Punk', 'Random Access Memories', 'Electrónica', 248),
('Lose Yourself', 'Eminem', '8 Mile', 'Hip Hop', 326),
('Four Seasons - Spring', 'Antonio Vivaldi', 'The Four Seasons', 'Clásica', 193),
('Despacito', 'Luis Fonsi', 'Despacito', 'Reggaeton', 228),
('Hurt', 'Johnny Cash', 'American IV', 'Otro', 216);
```

---

### `supabase/migrations_search.sql` (Full Text Search + RPC)

Esta es la migración más avanzada. Permite buscar canciones **directamente en PostgreSQL** sin tener que cargar todas las canciones al navegador y filtrar en JavaScript.

#### Paso 1: Columna vectorizada
```sql
ALTER TABLE canciones
ADD COLUMN IF NOT EXISTS search_vector tsvector
GENERATED ALWAYS AS (
    setweight(to_tsvector('spanish', COALESCE(titulo, '')), 'A') ||
    setweight(to_tsvector('spanish', COALESCE(artista, '')), 'B') ||
    setweight(to_tsvector('spanish', COALESCE(album, '')), 'C')
) STORED;
```

**¿Qué es `tsvector`?** Es un tipo especial de PostgreSQL que almacena texto "normalizado" (sin mayúsculas, sin acentos, sin palabras vacías) listo para búsquedas rápidas.

#### Paso 2: Índice GIN
```sql
CREATE INDEX IF NOT EXISTS idx_canciones_search_vector
ON canciones USING GIN (search_vector);
```

**¿Por qué GIN?** GIN (Generalized Inverted Index) es el índice más rápido para búsquedas de texto completo. Es ideal para columnas `tsvector`.

#### Paso 3: Función RPC
```sql
CREATE OR REPLACE FUNCTION search_canciones(query TEXT)
RETURNS TABLE (id BIGINT, titulo TEXT, artista TEXT, album TEXT, genero TEXT, duracion INTEGER, created_at TIMESTAMPTZ, updated_at TIMESTAMPTZ)
AS $$
BEGIN
    RETURN QUERY
    SELECT c.id, c.titulo, c.artista, c.album, c.genero, c.duracion, c.created_at, c.updated_at
    FROM canciones c
    WHERE
        c.search_vector @@ plainto_tsquery('spanish', query)
        OR c.titulo ILIKE '%' || query || '%'
        OR c.artista ILIKE '%' || query || '%'
        OR c.album ILIKE '%' || query || '%'
    ORDER BY
        CASE WHEN c.titulo ILIKE query THEN 0 ELSE 1 END,
        c.created_at DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

#### Uso desde el frontend (opcional)
```javascript
const { data } = await supabase.rpc('search_canciones', { query: 'queen' })
```

> **Ventaja:** En lugar de hacer `.select('*')` y cargar 10.000 canciones al navegador para filtrar con `.filter()`, esta función devuelve **solo** las canciones que coinciden. Es mucho más rápido y consume menos datos.

---

## 📝 RESUMEN: Lo que te van a preguntar

### 1. Crear tabla en Supabase
```sql
CREATE TABLE canciones (id BIGINT IDENTITY, titulo TEXT NOT NULL, ...);
```

### 2. Políticas RLS
```sql
ALTER TABLE canciones ENABLE ROW LEVEL SECURITY;
CREATE POLICY "lectura" ON canciones FOR SELECT USING (true);
```

### 3. Trigger `updated_at`
```sql
CREATE FUNCTION set_updated_at() RETURNS TRIGGER...
CREATE TRIGGER ... BEFORE UPDATE ... EXECUTE FUNCTION set_updated_at();
```

### 4. Cliente Supabase (cliente vs servidor)
```javascript
// Cliente
import { createClient } from '@supabase/supabase-js'
// Servidor
import { createServerClient } from '@supabase/ssr'
```

### 5. Zustand (favoritos)
```javascript
create(persist((set) => ({
  favoritas: [],
  añadirFavorita: (id) => set(state => ({ favoritas: [...state.favoritas, id] })),
  eliminarFavorita: (id) => set(state => ({ favoritas: state.favoritas.filter(f => f !== id) }))
}), { name: "favoritas-storage" }))
```

### 6. Formulario INSERT + redirect
```javascript
supabase.from('canciones').insert([{ titulo, artista }])
router.refresh()
router.push("/")
```

### 7. Listar SELECT + filtro local
```javascript
supabase.from('canciones').select('*').order('created_at', { ascending: false })
// Filtro en cliente:
canciones.filter(c => c.titulo.toLowerCase().includes(termino))
```

### 8. API Route
```javascript
export async function POST(req) {
  const { ids } = await req.json()
  return Response.json(data)
}
```

### 9. Fetch a API externa (iTunes)
```javascript
fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(termino)}&entity=song&limit=20`)
```

### 10. Server Component con fetch desde Supabase
```javascript
const supabase = createSupabaseServerClient()
const { data } = await supabase.from('canciones').select('*').eq('id', id).single()
```

---

## 🎯 Checklist para el examen

- [ ] Migración SQL creada (CREATE TABLE + RLS + TRIGGER)
- [ ] `.env.local` configurado
- [ ] Cliente Supabase en `lib/clientSupabase.js` (con `"use client"`)
- [ ] Cliente servidor en `lib/serverSupabase.js` (para API routes y Server Components)
- [ ] Store Zustand con persist (favoritos)
- [ ] Componente `"use client"` con `useEffect` + `useState`
- [ ] Formulario que inserta en Supabase (`.insert()`) y redirige con `useRouter`
- [ ] Botón Like que usa Zustand (`.includes()`, `.toggle()`)
- [ ] Página de favoritos con llamada a API Route
- [ ] API Route que consulta Supabase (`.in('id', ids)`)
- [ ] Server Component con fetch desde Supabase (`cancion/[id]`)
- [ ] Barra de búsqueda local filtrando canciones
- [ ] Integración opcional con API pública (iTunes)
- [ ] Migraciones adicionales ejecutadas (índices + constraints + seed extendido)
- [ ] Full Text Search configurado (columna tsvector + índice GIN + función RPC)
- [ ] Todo funcionando sin errores
