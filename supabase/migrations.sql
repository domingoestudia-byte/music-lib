-- =====================================================
-- MIGRATION COMPLETA: Tabla canciones con audio
-- Ejecutar en Supabase SQL Editor para recrear todo
-- =====================================================

-- Limpiar tablas existentes si existen
DROP TABLE IF EXISTS canciones CASCADE;

-- =====================================================
-- TABLA: canciones
-- =====================================================
CREATE TABLE canciones (
    id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    titulo TEXT NOT NULL,
    artista TEXT NOT NULL,
    album TEXT NOT NULL DEFAULT 'Desconocido',
    genero TEXT NOT NULL DEFAULT 'Otro',
    imagen_url TEXT,
    audio_url TEXT,         -- URL del preview de audio (30s Deezer)
    duracion INTEGER,       -- duración en segundos
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- POLÍTICAS DE SEGURIDAD (Row Level Security)
-- =====================================================
ALTER TABLE canciones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permitir lectura pública"
ON canciones FOR SELECT
USING (true);

CREATE POLICY "Permitir inserción pública"
ON canciones FOR INSERT
WITH CHECK (true);

CREATE POLICY "Permitir actualización pública"
ON canciones FOR UPDATE
USING (true)
WITH CHECK (true);

CREATE POLICY "Permitir eliminación pública"
ON canciones FOR DELETE
USING (true);

-- =====================================================
-- TRIGGER: Actualizar updated_at automáticamente
-- =====================================================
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

-- =====================================================
-- DATOS: Canciones de ejemplo con audio previews reales
-- =====================================================
INSERT INTO canciones (titulo, artista, album, genero, imagen_url, audio_url, duracion) VALUES
-- Madonna (principal)
('Like a Prayer', 'Madonna', 'Like a Prayer', 'Pop',
 'https://e-cdns-images.dzcdn.net/images/artist/f28ea45f8de0c3e5c48399683474825d/500x500-000000-80-0-0.jpg',
 'https://cdnt-preview.dzcdn.net/api/1/1/8/3/5/0/83568d6e8eab5d7d29effe9bf3a473ce.mp3?hdnea=exp=1780482719~acl=/api/1/1/8/3/5/0/83568d6e8eab5d7d29effe9bf3a473ce.mp3*~data=user_id=0,application_id=42~hmac=42a51252d54c04572e282dab0d1bce7f4be3ed1d6e8d6c5d330c777b5671059d',
 340),

('Vogue', 'Madonna', 'The Immaculate Collection', 'Pop',
 'https://e-cdns-images.dzcdn.net/images/artist/f28ea45f8de0c3e5c48399683474825d/500x500-000000-80-0-0.jpg',
 'https://cdnt-preview.dzcdn.net/api/1/1/c/1/f/0/c1fb5f5ef77403b79869be7f24d917c7.mp3?hdnea=exp=1780482719~acl=/api/1/1/c/1/f/0/c1fb5f5ef77403b79869be7f24d917c7.mp3*~data=user_id=0,application_id=42~hmac=ab038a42c5b87581429a90783f5667c6501771b76003986ad856b8302ec8df46',
 317),

('Material Girl', 'Madonna', 'Like a Virgin', 'Pop',
 'https://e-cdns-images.dzcdn.net/images/artist/f28ea45f8de0c3e5c48399683474825d/500x500-000000-80-0-0.jpg',
 'https://cdnt-preview.dzcdn.net/api/1/1/e/e/9/0/ee9c3a639fdb11994928e1c352ce0686.mp3?hdnea=exp=1780482719~acl=/api/1/1/e/e/9/0/ee9c3a639fdb11994928e1c352ce0686.mp3*~data=user_id=0,application_id=42~hmac=26aa9bd2496fa2c36e2fa461d48751d162110641e131a9299f7157012ef6fb10',
 240),

('Hung Up', 'Madonna', 'Confessions on a Dance Floor', 'Electrónica',
 'https://e-cdns-images.dzcdn.net/images/artist/f28ea45f8de0c3e5c48399683474825d/500x500-000000-80-0-0.jpg',
 'https://cdnt-preview.dzcdn.net/api/1/1/0/9/6/0/096286ef9836241cf1f34c03713f0222.mp3?hdnea=exp=1780482719~acl=/api/1/1/0/9/6/0/096286ef9836241cf1f34c03713f0222.mp3*~data=user_id=0,application_id=42~hmac=1b226cfa9bd66c24ee9f47abc0f573cdf544d211202801f296bf56667f626b2d',
 337),

('Frozen', 'Madonna', 'Ray of Light', 'Pop',
 'https://e-cdns-images.dzcdn.net/images/artist/f28ea45f8de0c3e5c48399683474825d/500x500-000000-80-0-0.jpg',
 'https://cdnt-preview.dzcdn.net/api/1/1/0/4/9/0/049c2000564f1f32644732401f2108e3.mp3?hdnea=exp=1780482719~acl=/api/1/1/0/4/9/0/049c2000564f1f32644732401f2108e3.mp3*~data=user_id=0,application_id=42~hmac=d94a40260fa2f126df7fd82ffad2a832a291e5a1bf68eda548781ae0da9200dc',
 367),

('La Isla Bonita', 'Madonna', 'True Blue', 'Pop',
 'https://e-cdns-images.dzcdn.net/images/artist/f28ea45f8de0c3e5c48399683474825d/500x500-000000-80-0-0.jpg',
 'https://cdnt-preview.dzcdn.net/api/1/1/5/1/f/0/51f71747bb538c3d878471af19512df2.mp3?hdnea=exp=1780482719~acl=/api/1/1/5/1/f/0/51f71747bb538c3d878471af19512df2.mp3*~data=user_id=0,application_id=42~hmac=9abc7f8a33ac76ef51e03062f9bbd10e9131c042cc62b8a5a5c0e87f8ea114b8',
 242),

-- Clásicos
('Bohemian Rhapsody', 'Queen', 'A Night at the Opera', 'Rock',
 'https://e-cdns-images.dzcdn.net/images/artist/03e485fe7197f4495f3de3428cd8a474/500x500-000000-80-0-0.jpg',
 'https://cdnt-preview.dzcdn.net/api/1/1/e/3/9/0/e395ad329758f01e5787f03e5286636f.mp3?hdnea=exp=1780482702~acl=/api/1/1/e/3/9/0/e395ad329758f01e5787f03e5286636f.mp3*~data=user_id=0,application_id=42~hmac=527a49d49926e6a62fb138ef3bb3b4025a9522672dd6a10e073be44de1f9667e',
 354),

('Thriller', 'Michael Jackson', 'Thriller', 'Pop',
 'https://e-cdns-images.dzcdn.net/images/artist/b85702860e4b1b4c2d4b2a5a5d8b9e0f/500x500-000000-80-0-0.jpg',
 'https://cdnt-preview.dzcdn.net/api/1/1/3/8/3/0/3832b349ee4d8b66f6022bc99dcca300.mp3?hdnea=exp=1780482702~acl=/api/1/1/3/8/3/0/3832b349ee4d8b66f6022bc99dcca300.mp3*~data=user_id=0,application_id=42~hmac=12c1dfb9b781a8e6c7303c8c6004e7a259ecbc2e248e93f3835f7e59c713337b',
 358),

('Hotel California', 'Eagles', 'Hotel California', 'Rock',
 'https://e-cdns-images.dzcdn.net/images/artist/0d44d2e8093b1f5e3a230c068c5b2c7e/500x500-000000-80-0-0.jpg',
 'https://cdnt-preview.dzcdn.net/api/1/1/d/e/0/0/de0b52925103149e94a7123d0c0cb6c4.mp3?hdnea=exp=1780482702~acl=/api/1/1/d/e/0/0/de0b52925103149e94a7123d0c0cb6c4.mp3*~data=user_id=0,application_id=42~hmac=630ca1414d3379f64642cf636a2dc5f13d944d007d446aa67ea7cba6c598d311',
 391);