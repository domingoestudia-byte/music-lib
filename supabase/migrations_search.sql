-- =====================================================
-- MIGRATION: Full Text Search (FTS) + Función RPC
-- Permite buscar canciones directamente en PostgreSQL
-- en lugar de cargar todo al cliente y filtrar ahí.
-- =====================================================

-- 1. Añadir columna de búsqueda vectorizada (almacena el texto normalizado)
ALTER TABLE canciones
ADD COLUMN IF NOT EXISTS search_vector tsvector
GENERATED ALWAYS AS (
    setweight(to_tsvector('spanish', COALESCE(titulo, '')), 'A') ||
    setweight(to_tsvector('spanish', COALESCE(artista, '')), 'B') ||
    setweight(to_tsvector('spanish', COALESCE(album, '')), 'C')
) STORED;

-- 2. Crear índice GIN para búsquedas de texto completo (muy rápido)
CREATE INDEX IF NOT EXISTS idx_canciones_search_vector
ON canciones USING GIN (search_vector);

-- 3. Función RPC para buscar canciones desde el frontend
-- Uso en el cliente:
--   const { data } = await supabase.rpc('search_canciones', { query: 'queen' })
CREATE OR REPLACE FUNCTION search_canciones(query TEXT)
RETURNS TABLE (
    id BIGINT,
    titulo TEXT,
    artista TEXT,
    album TEXT,
    genero TEXT,
    duracion INTEGER,
    created_at TIMESTAMPTZ,
    updated_at TIMESTAMPTZ
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        c.id,
        c.titulo,
        c.artista,
        c.album,
        c.genero,
        c.duracion,
        c.created_at,
        c.updated_at
    FROM canciones c
    WHERE
        -- Búsqueda por Full Text Search (palabras completas, ranking)
        c.search_vector @@ plainto_tsquery('spanish', query)
        OR
        -- Fallback por LIKE para coincidencias parciales (título, artista o álbum)
        c.titulo ILIKE '%' || query || '%'
        OR c.artista ILIKE '%' || query || '%'
        OR c.album ILIKE '%' || query || '%'
    ORDER BY
        -- Priorizar canciones donde el título coincida exactamente
        CASE WHEN c.titulo ILIKE query THEN 0 ELSE 1 END,
        -- Luego ordenar por fecha de creación (más nuevas primero)
        c.created_at DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 4. Política para permitir que la función RPC acceda a la tabla
-- (necesaria porque SECURITY DEFINER ejecuta con los permisos del creador)
GRANT EXECUTE ON FUNCTION search_canciones(TEXT) TO anon;
GRANT EXECUTE ON FUNCTION search_canciones(TEXT) TO authenticated;
