-- =====================================================
-- MIGRATION: Índices para optimizar búsquedas y filtros
-- =====================================================

-- Índice en 'titulo' para búsquedas rápidas por nombre de canción
CREATE INDEX IF NOT EXISTS idx_canciones_titulo
ON canciones (titulo);

-- Índice en 'artista' para búsquedas por artista
CREATE INDEX IF NOT EXISTS idx_canciones_artista
ON canciones (artista);

-- Índice en 'album' para búsquedas por álbum
CREATE INDEX IF NOT EXISTS idx_canciones_album
ON canciones (album);

-- Índice compuesto en (artista, titulo) para ordenaciones comunes
CREATE INDEX IF NOT EXISTS idx_canciones_artista_titulo
ON canciones (artista, titulo);

-- Índice en 'genero' para filtrar por género musical
CREATE INDEX IF NOT EXISTS idx_canciones_genero
ON canciones (genero);

-- Índice en 'created_at' para ordenar por fecha de forma eficiente
CREATE INDEX IF NOT EXISTS idx_canciones_created_at
ON canciones (created_at DESC);
