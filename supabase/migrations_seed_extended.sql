-- =====================================================
-- MIGRATION: Datos de ejemplo extendidos
-- Cubre todos los géneros del formulario del proyecto
-- =====================================================

INSERT INTO canciones (titulo, artista, album, genero, duracion) VALUES
-- Rock
('Stairway to Heaven', 'Led Zeppelin', 'Led Zeppelin IV', 'Rock', 482),
('Sweet Child O Mine', 'Guns N Roses', 'Appetite for Destruction', 'Rock', 356),
('Back in Black', 'AC/DC', 'Back in Black', 'Rock', 255),

-- Pop
('Thriller', 'Michael Jackson', 'Thriller', 'Pop', 357),
('Like a Prayer', 'Madonna', 'Like a Prayer', 'Pop', 336),
('Rolling in the Deep', 'Adele', '21', 'Pop', 228),
('Uptown Funk', 'Mark Ronson', 'Uptown Special', 'Pop', 270),

-- Jazz
('So What', 'Miles Davis', 'Kind of Blue', 'Jazz', 434),
('Take Five', 'Dave Brubeck', 'Time Out', 'Jazz', 324),
('What a Wonderful World', 'Louis Armstrong', 'What a Wonderful World', 'Jazz', 139),

-- Electrónica
('Get Lucky', 'Daft Punk', 'Random Access Memories', 'Electrónica', 248),
('Strobe', 'Deadmau5', 'For Lack of a Better Name', 'Electrónica', 634),
('Midnight City', 'M83', 'Hurry Up, Were Dreaming', 'Electrónica', 243),

-- Hip Hop
('Lose Yourself', 'Eminem', '8 Mile', 'Hip Hop', 326),
('Juicy', 'The Notorious B.I.G.', 'Ready to Die', 'Hip Hop', 300),
('N.Y. State of Mind', 'Nas', 'Illmatic', 'Hip Hop', 293),
('Sicko Mode', 'Travis Scott', 'Astroworld', 'Hip Hop', 312),

-- Clásica
('Four Seasons - Spring', 'Antonio Vivaldi', 'The Four Seasons', 'Clásica', 193),
('Für Elise', 'Ludwig van Beethoven', 'Bagatelle No. 25', 'Clásica', 172),
('The Marriage of Figaro', 'Wolfgang Amadeus Mozart', 'Le nozze di Figaro', 'Clásica', 285),

-- Reggaeton
('Despacito', 'Luis Fonsi', 'Despacito', 'Reggaeton', 228),
('Gasolina', 'Daddy Yankee', 'Barrio Fino', 'Reggaeton', 192),
('Dakiti', 'Bad Bunny', 'El Último Tour Del Mundo', 'Reggaeton', 205),
('Tusa', 'Karol G', 'KG0516', 'Reggaeton', 200),

-- Otro (canciones de géneros no categorizados)
('Hurt', 'Johnny Cash', 'American IV', 'Otro', 216),
('The Sound of Silence', 'Simon & Garfunkel', 'Sounds of Silence', 'Otro', 185),
('Take On Me', 'a-ha', 'Hunting High and Low', 'Otro', 225);
