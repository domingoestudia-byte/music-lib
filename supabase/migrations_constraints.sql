-- =====================================================
-- MIGRATION: Constraints de integridad adicionales
-- =====================================================

-- Evitar duraciones negativas o cero
ALTER TABLE canciones
ADD CONSTRAINT chk_canciones_duracion_positiva
CHECK (duracion IS NULL OR duracion > 0);

-- Evitar duplicados exactos de la misma canción en el mismo álbum
ALTER TABLE canciones
ADD CONSTRAINT uq_canciones_titulo_artista_album
UNIQUE (titulo, artista, album);

-- Asegurar que titulo y artista no sean cadenas vacías
ALTER TABLE canciones
ADD CONSTRAINT chk_canciones_titulo_no_vacio
CHECK (LENGTH(TRIM(titulo)) > 0);

ALTER TABLE canciones
ADD CONSTRAINT chk_canciones_artista_no_vacio
CHECK (LENGTH(TRIM(artista)) > 0);
