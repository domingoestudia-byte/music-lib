-- =====================================================
-- MIGRATION: Crear tabla canciones
-- =====================================================
CREATE TABLE canciones (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    titulo TEXT NOT NULL,
    artista TEXT NOT NULL,
    album TEXT NOT NULL DEFAULT 'Desconocido',
    genero TEXT NOT NULL DEFAULT 'Otro',
    imagen_url TEXT,
    duracion INTEGER, -- duración en segundos
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- POLÍTICAS DE SEGURIDAD (Row Level Security)
-- =====================================================

-- Habilitar RLS en la tabla
ALTER TABLE canciones ENABLE ROW LEVEL SECURITY;

-- Política: Permitir SELECT a todos (público)
CREATE POLICY "Permitir lectura pública" 
ON canciones FOR SELECT 
USING (true);

-- Política: Permitir INSERT a todos (para el formulario)
CREATE POLICY "Permitir inserción pública" 
ON canciones FOR INSERT 
WITH CHECK (true);

-- Política: Permitir UPDATE a todos
CREATE POLICY "Permitir actualización pública" 
ON canciones FOR UPDATE 
USING (true) 
WITH CHECK (true);

-- Política: Permitir DELETE a todos
CREATE POLICY "Permitir eliminación pública" 
ON canciones FOR DELETE 
USING (true);

-- =====================================================
-- TRIGGER: Actualizar updated_at automáticamente
-- =====================================================

-- Crear función para el trigger
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Crear trigger BEFORE UPDATE
CREATE TRIGGER trigger_set_updated_at
BEFORE UPDATE ON canciones
FOR EACH ROW
EXECUTE FUNCTION set_updated_at();

-- =====================================================
-- DATOS DE EJEMPLO (opcional)
-- =====================================================
INSERT INTO canciones (titulo, artista, album, genero, duracion) VALUES
('Bohemian Rhapsody', 'Queen', 'A Night at the Opera', 'Rock', 354),
('Billie Jean', 'Michael Jackson', 'Thriller', 'Pop', 294),
('Smells Like Teen Spirit', 'Nirvana', 'Nevermind', 'Grunge', 301),
('Hotel California', 'Eagles', 'Hotel California', 'Rock', 391);