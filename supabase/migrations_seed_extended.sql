-- =====================================================
-- MIGRATION: Datos extendidos (POST-migración principal)
-- Requiere que migrations.sql se haya ejecutado primero
-- =====================================================

INSERT INTO canciones (titulo, artista, album, genero, imagen_url, audio_url, duracion) VALUES
-- Rock
('Stairway to Heaven', 'Led Zeppelin', 'Led Zeppelin IV', 'Rock', NULL, NULL, 482),
('Sweet Child O Mine', 'Guns N Roses', 'Appetite for Destruction', 'Rock', NULL, NULL, 356),
('Back in Black', 'AC/DC', 'Back in Black', 'Rock', NULL, NULL, 255),

-- Jazz
('So What', 'Miles Davis', 'Kind of Blue', 'Jazz', NULL, NULL, 434),
('Take Five', 'Dave Brubeck', 'Time Out', 'Jazz', NULL, NULL, 324),
('What a Wonderful World', 'Louis Armstrong', 'What a Wonderful World', 'Jazz', NULL, NULL, 139),

-- Electrónica
('Get Lucky', 'Daft Punk', 'Random Access Memories', 'Electrónica', NULL, NULL, 248),
('Strobe', 'Deadmau5', 'For Lack of a Better Name', 'Electrónica', NULL, NULL, 634),
('Midnight City', 'M83', 'Hurry Up, Were Dreaming', 'Electrónica', NULL, NULL, 243),

-- Hip Hop
('Lose Yourself', 'Eminem', '8 Mile', 'Hip Hop', NULL, NULL, 326),
('Juicy', 'The Notorious B.I.G.', 'Ready to Die', 'Hip Hop', NULL, NULL, 300),
('N.Y. State of Mind', 'Nas', 'Illmatic', 'Hip Hop', NULL, NULL, 293),

-- Clásica
('Four Seasons - Spring', 'Antonio Vivaldi', 'The Four Seasons', 'Clásica', NULL, NULL, 193),
('Für Elise', 'Ludwig van Beethoven', 'Bagatelle No. 25', 'Clásica', NULL, NULL, 172),

-- Reggaeton
('Despacito', 'Luis Fonsi', 'Despacito', 'Reggaeton', NULL, NULL, 228),
('Gasolina', 'Daddy Yankee', 'Barrio Fino', 'Reggaeton', NULL, NULL, 192),
('Dakiti', 'Bad Bunny', 'El Último Tour Del Mundo', 'Reggaeton', NULL, NULL, 205);