INSERT INTO public.canciones (titulo, artista, album, genero, duracion)
VALUES
  ('Bohemian Rhapsody', 'Queen', 'A Night at the Opera', 'Rock', 354),
  ('Billie Jean', 'Michael Jackson', 'Thriller', 'Pop', 294),
  ('Smells Like Teen Spirit', 'Nirvana', 'Nevermind', 'Grunge', 301),
  ('Hotel California', 'Eagles', 'Hotel California', 'Rock', 391)
ON CONFLICT DO NOTHING;
